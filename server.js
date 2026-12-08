const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 3000);
const DB_PATH = process.env.DB_PATH || path.join(ROOT, 'digital-games.sqlite');
const db = new DatabaseSync(DB_PATH);

db.exec(`
PRAGMA foreign_keys=ON;
PRAGMA journal_mode=WAL;

CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  username TEXT NOT NULL UNIQUE COLLATE NOCASE,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  phone TEXT DEFAULT '',
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'customer' CHECK(role IN ('admin','staff','customer')),
  permissions TEXT NOT NULL DEFAULT '[]',
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categories(
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE COLLATE NOCASE,
  description TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS games(
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL UNIQUE,
  category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
  publisher TEXT NOT NULL DEFAULT 'Independent',
  price REAL NOT NULL DEFAULT 19.99,
  platforms TEXT NOT NULL DEFAULT 'Steam · Windows',
  description TEXT NOT NULL DEFAULT '',
  sys_req_min TEXT NOT NULL DEFAULT '',
  sys_req_rec TEXT NOT NULL DEFAULT '',
  image_url TEXT DEFAULT '',
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS suppliers(
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  contact_email TEXT DEFAULT '',
  website TEXT DEFAULT '',
  notes TEXT DEFAULT '',
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders(
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  total REAL NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK(status IN ('Pending','Fulfilled','Cancelled')),
  payment_method TEXT NOT NULL DEFAULT 'Card',
  payment_status TEXT NOT NULL DEFAULT 'Pending' CHECK(payment_status IN ('Pending','Paid','Refunded')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items(
  id INTEGER PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  game_id INTEGER NOT NULL REFERENCES games(id),
  quantity INTEGER NOT NULL,
  price REAL NOT NULL
);

CREATE TABLE IF NOT EXISTS digital_keys(
  id INTEGER PRIMARY KEY,
  game_id INTEGER NOT NULL REFERENCES games(id) ON DELETE CASCADE,
  supplier_id INTEGER REFERENCES suppliers(id) ON DELETE SET NULL,
  key_code TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'Available' CHECK(status IN ('Available','Sold','Revoked')),
  order_id INTEGER REFERENCES orders(id) ON DELETE SET NULL,
  added_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS payments(
  id INTEGER PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id),
  amount REAL NOT NULL,
  method TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Paid' CHECK(status IN ('Pending','Paid','Refunded')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS auth_sessions(
  token_hash TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires INTEGER NOT NULL
);
`);

try { db.exec("ALTER TABLE games ADD COLUMN image_url TEXT DEFAULT ''"); } catch {}

function hashPass(pw, salt = crypto.randomBytes(16).toString('hex')) {
  return `${salt}:${crypto.scryptSync(pw, salt, 64).toString('hex')}`;
}

function verifyPass(pw, stored) {
  try {
    const [salt, hex] = stored.split(':');
    return crypto.timingSafeEqual(crypto.scryptSync(pw, salt, 64), Buffer.from(hex, 'hex'));
  } catch {
    return false;
  }
}

function makeKey(prefix) {
  const seg = () => crypto.randomBytes(2).toString('hex').toUpperCase();
  return `${prefix}-${seg()}-${seg()}-${seg()}`;
}

const ALL_PERMS = ['manage_catalog', 'manage_inventory', 'manage_orders', 'view_reports'];

if (!db.prepare('SELECT COUNT(*) n FROM users').get().n) {
  const addUser = db.prepare('INSERT INTO users(name,username,email,phone,password_hash,role,permissions) VALUES(?,?,?,?,?,?,?)');
  addUser.run('Rohit', 'rohit', 'rohit@vaultkey.local', '555-0101', hashPass('test123!'), 'admin', JSON.stringify(ALL_PERMS));
  addUser.run('Saurav', 'saurav', 'saurav@vaultkey.local', '555-0102', hashPass('test123!'), 'staff', JSON.stringify(ALL_PERMS));
  addUser.run('Sumit', 'sumit', 'sumit@vaultkey.local', '555-0103', hashPass('test123!'), 'staff', JSON.stringify(['manage_catalog', 'manage_orders']));
  addUser.run('Ashwani', 'ashwani', 'ashwani@example.com', '555-0104', hashPass('test123!'), 'customer', '[]');
  addUser.run('Alex Morgan', 'alex', 'alex@example.com', '555-0105', hashPass('test123!'), 'customer', '[]');

  const addCat = db.prepare('INSERT INTO categories(name,description) VALUES(?,?)');
  [
    ['Action RPG', 'Story-driven role-playing adventures and real-time combat'],
    ['Strategy', 'Tactical turn-based and grand strategy titles'],
    ['Indie', 'Curated independent games with distinct art and mechanics'],
    ['Sci-Fi', 'Space exploration, cyberpunk, and futuristic worlds'],
    ['Simulation', 'City builders, management sims, and realistic sandboxes'],
  ].forEach((c) => addCat.run(...c));

  const addSup = db.prepare('INSERT INTO suppliers(name,contact_email,website,notes) VALUES(?,?,?,?)');
  [
    ['Direct Publisher Hub', 'keys@publisherhub.example', 'https://publisherhub.example', 'Primary AAA & AA digital key distributor'],
    ['Nordic Key Distribution', 'supply@nordickeys.example', 'https://nordickeys.example', 'European strategy and simulation catalog'],
    ['IndieVault Partners', 'hello@indievault.example', 'https://indievault.example', 'Direct indie studio key allocations'],
  ].forEach((s) => addSup.run(...s));

  const addGame = db.prepare('INSERT INTO games(title,category_id,publisher,price,platforms,description,sys_req_min,sys_req_rec) VALUES(?,?,?,?,?,?,?,?)');
  const gamesSeed = [
    [
      'Aetheris: Shattered Spire', 1, 'Solstice Interactive', 39.99, 'Steam · Windows / Linux',
      'An atmospheric action RPG set across floating obsidian citadels. Master elemental parries, craft modular relics, and uncover the fate of the Spire.',
      'OS: Windows 10 64-bit | CPU: Ryzen 5 3600 / i5-10400 | RAM: 16 GB | GPU: GTX 1660 Super | Storage: 45 GB SSD',
      'OS: Windows 11 64-bit | CPU: Ryzen 7 5800X / i7-12700 | RAM: 16 GB | GPU: RTX 3070 | Storage: 45 GB NVMe',
      'AETH', 1, 6,
    ],
    [
      'Helios Protocol', 4, 'Kestrel Labs', 29.50, 'Steam · Windows / macOS',
      'Command an orbital research station caught in a solar anomaly. Balance reactor thermals, crew morale, and autonomous drone sorties.',
      'OS: Windows 10 / macOS 13 | CPU: Quad-core 2.8 GHz | RAM: 8 GB | GPU: GTX 1060 / M1 | Storage: 18 GB',
      'OS: Windows 11 / macOS 14 | CPU: 6-core 3.4 GHz | RAM: 16 GB | GPU: RTX 2060 / M2 Pro | Storage: 18 GB SSD',
      'HELI', 2, 5,
    ],
    [
      'Crown & Meridian', 2, 'Alderbrook Studio', 44.00, 'GOG · Windows',
      'Grand maritime strategy spanning four centuries of trade routes, naval diplomacy, and dynamic weather campaigns.',
      'OS: Windows 10 64-bit | CPU: i5-8400 | RAM: 8 GB | GPU: GTX 1050 Ti | Storage: 22 GB',
      'OS: Windows 11 64-bit | CPU: i7-11700 | RAM: 16 GB | GPU: RTX 3060 | Storage: 22 GB SSD',
      'CRWN', 2, 4,
    ],
    [
      'Glass Harbor', 3, 'Paperkite Collective', 18.00, 'Steam · Windows / macOS / Linux',
      'A quiet coastal mystery where you restore a tidal observatory and decode radio transmissions from neighboring islands.',
      'OS: Windows 10 / macOS 12 | CPU: Dual-core 2.4 GHz | RAM: 4 GB | GPU: Integrated DX11 | Storage: 4 GB',
      'OS: Windows 11 / macOS 13 | CPU: Quad-core 3.0 GHz | RAM: 8 GB | GPU: GTX 1050 | Storage: 4 GB SSD',
      'GLAS', 3, 7,
    ],
    [
      'Timberline Express', 5, 'Northrail Works', 24.99, 'Epic · Windows',
      'Design high-altitude freight rail networks, manage locomotive maintenance schedules, and keep mountain towns supplied through winter.',
      'OS: Windows 10 64-bit | CPU: Ryzen 3 3100 | RAM: 8 GB | GPU: RX 570 | Storage: 12 GB',
      'OS: Windows 11 64-bit | CPU: Ryzen 5 5600 | RAM: 16 GB | GPU: RTX 3060 | Storage: 12 GB SSD',
      'TIMB', 2, 2,
    ],
    [
      'Vespera Drift', 4, 'ZeroG Foundry', 34.00, 'Steam · Windows',
      'Zero-gravity salvage sim and tactical co-op extraction inside derelict deep-space freighters.',
      'OS: Windows 10 64-bit | CPU: i5-9600K | RAM: 16 GB | GPU: RTX 2060 | Storage: 30 GB SSD',
      'OS: Windows 11 64-bit | CPU: i7-12700K | RAM: 32 GB | GPU: RTX 4070 | Storage: 30 GB NVMe',
      'VESP', 1, 5,
    ],
  ];

  const addKey = db.prepare('INSERT INTO digital_keys(game_id,supplier_id,key_code,status) VALUES(?,?,?,?)');
  gamesSeed.forEach(([title, catId, pub, price, plat, desc, reqMin, reqRec, prefix, supId, count]) => {
    const r = addGame.run(title, catId, pub, price, plat, desc, reqMin, reqRec);
    for (let i = 0; i < count; i++) {
      addKey.run(r.lastInsertRowid, supId, makeKey(prefix), 'Available');
    }
  });

  // Seed one fulfilled order for Maya so library & reports have initial data
  const order1 = db.prepare("INSERT INTO orders(user_id,total,status,payment_method,payment_status,created_at) VALUES(4,57.99,'Fulfilled','Card','Paid',datetime('now','-1 day'))").run();
  db.prepare('INSERT INTO order_items(order_id,game_id,quantity,price) VALUES(?,?,?,?),(?,?,?,?)').run(order1.lastInsertRowid, 1, 1, 39.99, order1.lastInsertRowid, 4, 1, 18.00);
  db.prepare("INSERT INTO payments(order_id,user_id,amount,method,status,created_at) VALUES(?,?,?,'Card','Paid',datetime('now','-1 day'))").run(order1.lastInsertRowid, 4, 57.99);
  const k1 = db.prepare("SELECT id FROM digital_keys WHERE game_id=1 AND status='Available' LIMIT 1").get();
  const k4 = db.prepare("SELECT id FROM digital_keys WHERE game_id=4 AND status='Available' LIMIT 1").get();
  if (k1) db.prepare("UPDATE digital_keys SET status='Sold', order_id=? WHERE id=?").run(order1.lastInsertRowid, k1.id);
  if (k4) db.prepare("UPDATE digital_keys SET status='Sold', order_id=? WHERE id=?").run(order1.lastInsertRowid, k4.id);
}

// Idempotent 50-game catalog seed with Steam CDN cover URLs
(function seed50Games() {
  // Only the first start fills the catalog (these games bring the first covers). Later starts must keep what staff changed.
  if (db.prepare("SELECT 1 FROM games WHERE image_url <> ''").get()) return;
  const ensureCat = db.prepare('INSERT OR IGNORE INTO categories(name,description) VALUES(?,?)');
  [
    ['Action-Adventure', 'Story-driven action and exploration titles'],
    ['Action RPG', 'Role-playing adventures with real-time combat'],
    ['RPG', 'Deep narrative and character-driven role-playing games'],
    ['Horror', 'Atmospheric survival horror and psychological thrillers'],
    ['FPS', 'Competitive and story-driven first-person shooters'],
    ['Fighting', 'Competitive arcade and tournament fighting games'],
    ['Strategy', 'Tactical turn-based and grand strategy titles'],
    ['Sci-Fi', 'Space exploration, cyberpunk, and futuristic worlds'],
    ['Simulation', 'City builders, management sims, and realistic sandboxes'],
    ['Indie', 'Curated independent games with distinct art and mechanics'],
  ].forEach((c) => ensureCat.run(...c));

  const getCatId = (name) => db.prepare('SELECT id FROM categories WHERE name=?').get(name)?.id || null;
  const supId = db.prepare('SELECT id FROM suppliers ORDER BY id LIMIT 1').get()?.id || null;
  const existsGame = db.prepare('SELECT id FROM games WHERE title=?');
  const updImg = db.prepare('UPDATE games SET image_url=?, category_id=?, price=?, platforms=? WHERE id=?');
  const insGame = db.prepare('INSERT INTO games(title,category_id,publisher,price,platforms,description,sys_req_min,sys_req_rec,image_url) VALUES(?,?,?,?,?,?,?,?,?)');
  const insKey = db.prepare("INSERT INTO digital_keys(game_id,supplier_id,key_code,status) VALUES(?,?,?,'Available')");

  const games50 = [
    ['Red Dead Redemption 2', 'Action-Adventure', 'Rockstar Games', 59.99, 'Rockstar Launcher', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg', 'Epic tale of honor and loyalty in America at the dawn of the modern age, featuring a vast living frontier and Red Dead Online.', 'OS: Windows 10 | CPU: i5-2500K / FX-6300 | RAM: 8 GB | GPU: GTX 770 2GB | Storage: 150 GB', 'OS: Windows 10 | CPU: i7-4770K / Ryzen 5 1500X | RAM: 12 GB | GPU: GTX 1060 6GB | Storage: 150 GB SSD', 'RDR2', 7],
    ['Grand Theft Auto V', 'Action-Adventure', 'Rockstar Games', 29.99, 'Rockstar Launcher', 'https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg', 'Explore Los Santos and Blaine County in the complete GTAV story experience plus Grand Theft Auto Online.', 'OS: Windows 10 64-bit | CPU: i5-3470 / FX-8350 | RAM: 8 GB | GPU: GTX 660 2GB | Storage: 110 GB', 'OS: Windows 10 64-bit | CPU: i5-8400 / Ryzen 5 2600 | RAM: 16 GB | GPU: GTX 1060 | Storage: 110 GB SSD', 'GTAV', 9],
    ['Cyberpunk 2077', 'RPG', 'CD PROJEKT RED', 59.99, 'GOG / Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg', 'An open-world, action-adventure RPG set in Night City, a megalopolis obsessed with power, glamour, and cybernetic body modification.', 'OS: Windows 10 64-bit | CPU: i7-6700 / Ryzen 5 1600 | RAM: 12 GB | GPU: GTX 1060 6GB | Storage: 70 GB SSD', 'OS: Windows 10 64-bit | CPU: i7-12700 / Ryzen 7 7800X3D | RAM: 16 GB | GPU: RTX 2060 Super | Storage: 70 GB NVMe', 'CP77', 7],
    ['Elden Ring', 'Action RPG', 'Bandai Namco', 59.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg', 'A dark fantasy action-RPG set in the Lands Between, featuring seamless open exploration and challenging boss encounters.', 'OS: Windows 10 | CPU: i5-8400 / Ryzen 3 3300X | RAM: 12 GB | GPU: GTX 1060 3GB | Storage: 60 GB', 'OS: Windows 11 | CPU: i7-8700K / Ryzen 5 3600X | RAM: 16 GB | GPU: GTX 1070 / RX Vega 56 | Storage: 60 GB SSD', 'ELDR', 8],
    ['The Witcher 3: Wild Hunt', 'RPG', 'CD PROJEKT RED', 39.99, 'GOG / Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg', 'Step into the boots of Geralt of Rivia, a monster slayer for hire, across a war-torn continent teeming with contracts.', 'OS: Windows 10 64-bit | CPU: i5-7400 / Ryzen 5 1600 | RAM: 8 GB | GPU: GTX 1060 | Storage: 50 GB', 'OS: Windows 11 64-bit | CPU: i7-8700K / Ryzen 5 3600 | RAM: 16 GB | GPU: RTX 3060 | Storage: 50 GB SSD', 'WTCH', 8],
    ["Baldur's Gate 3", 'RPG', 'Larian Studios', 59.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/header.jpg', 'Party-based RPG set in the Dungeons & Dragons universe where your choices shape a sweeping tale of fellowship and survival.', 'OS: Windows 10 64-bit | CPU: i5-4690 / FX 8350 | RAM: 8 GB | GPU: GTX 970 / RX 480 | Storage: 150 GB SSD', 'OS: Windows 11 64-bit | CPU: i7-8700K / Ryzen 5 3600 | RAM: 16 GB | GPU: RTX 2060 Super | Storage: 150 GB SSD', 'BG3K', 8],
    ['God of War (2018)', 'Action-Adventure', 'Sony Interactive Entertainment', 49.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1593500/header.jpg', 'Living as a man outside the shadow of the gods, Kratos must adapt to unfamiliar lands and guide his son Atreus.', 'OS: Windows 10 64-bit | CPU: i5-2500k / Ryzen 3 1200 | RAM: 8 GB | GPU: GTX 960 / R9 290X | Storage: 70 GB', 'OS: Windows 10 64-bit | CPU: i5-6600k / Ryzen 5 2400 G | RAM: 8 GB | GPU: GTX 1060 / RX 570 | Storage: 70 GB SSD', 'GOW1', 6],
    ['God of War Ragnarök', 'Action-Adventure', 'Sony Interactive Entertainment', 59.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/2322010/header.jpg', 'Join Kratos and Atreus on a mythic journey across the Nine Realms as Fimbulwinter draws to a close.', 'OS: Windows 10 64-bit | CPU: i5-4670k / Ryzen 3 1200 | RAM: 8 GB | GPU: GTX 1060 / RX 5500 XT | Storage: 190 GB SSD', 'OS: Windows 11 64-bit | CPU: i5-8600 / Ryzen 5 3600 | RAM: 16 GB | GPU: RTX 2060 Super | Storage: 190 GB SSD', 'GOWR', 6],
    ["Marvel's Spider-Man Remastered", 'Action-Adventure', 'Sony Interactive Entertainment', 59.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1817070/header.jpg', 'Swing through Marvel’s New York as an experienced Peter Parker fighting iconic villains with acrobatic combat.', 'OS: Windows 10 64-bit | CPU: i3-4160 | RAM: 8 GB | GPU: GTX 950 / RX 470 | Storage: 75 GB', 'OS: Windows 10 64-bit | CPU: i5-4670 / Ryzen 5 1600 | RAM: 16 GB | GPU: GTX 1060 6GB / RX 580 | Storage: 75 GB SSD', 'SMR1', 6],
    ["Marvel's Spider-Man 2", 'Action-Adventure', 'Sony Interactive Entertainment', 59.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/2651280/header.jpg', 'Spider-Men Peter Parker and Miles Morales face the ultimate test of strength inside and outside the mask against Venom.', 'OS: Windows 10 64-bit | CPU: i3-8100 / Ryzen 3 3100 | RAM: 16 GB | GPU: GTX 1650 / RX 5500 XT | Storage: 140 GB SSD', 'OS: Windows 11 64-bit | CPU: i5-8400 / Ryzen 5 3600 | RAM: 16 GB | GPU: RTX 3060 / RX 5700 | Storage: 140 GB SSD', 'SMR2', 6],
    ['Hogwarts Legacy', 'Action RPG', 'Warner Bros. Games', 59.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/990080/header.jpg', 'An immersive, open-world action RPG set in the 1800s wizarding world. Brew potions, master spells, and tame magical beasts.', 'OS: Windows 10 64-bit | CPU: i5-6600 / Ryzen 5 1400 | RAM: 16 GB | GPU: GTX 960 / RX 470 | Storage: 85 GB', 'OS: Windows 10 64-bit | CPU: i7-8700 / Ryzen 5 3600 | RAM: 16 GB | GPU: RTX 2060 / RX 5700 XT | Storage: 85 GB SSD', 'HWLG', 7],
    ['Black Myth: Wukong', 'Action RPG', 'Game Science', 59.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/2358720/header.jpg', 'An action RPG rooted in Chinese mythology. Set out as the Destined One to uncover the truth beneath a glorious legend.', 'OS: Windows 10 64-bit | CPU: i5-8400 / Ryzen 5 1600 | RAM: 16 GB | GPU: GTX 1060 6GB / RX 580 | Storage: 130 GB SSD', 'OS: Windows 10 64-bit | CPU: i7-9700 / Ryzen 5 5500 | RAM: 16 GB | GPU: RTX 2060 / RX 5700 XT | Storage: 130 GB SSD', 'BMWK', 8],
    ['Horizon Zero Dawn', 'Action RPG', 'Sony Interactive Entertainment', 49.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1151640/header.jpg', 'Experience Aloy’s legendary quest to unravel the mysteries of a future Earth ruled by Machines.', 'OS: Windows 10 64-bit | CPU: i5-2500K / FX 6300 | RAM: 8 GB | GPU: GTX 780 / R9 290 | Storage: 100 GB', 'OS: Windows 10 64-bit | CPU: i7-4770K / Ryzen 5 1500X | RAM: 16 GB | GPU: GTX 1060 / RX 580 | Storage: 100 GB SSD', 'HZD1', 6],
    ['Horizon Forbidden West', 'Action RPG', 'Sony Interactive Entertainment', 59.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/2420110/header.jpg', 'Explore distant lands, fight bigger and more awe-inspiring machines, and encounter astonishing new tribes as Aloy.', 'OS: Windows 10 64-bit | CPU: i3-8100 / Ryzen 3 1300X | RAM: 16 GB | GPU: GTX 1650 4GB | Storage: 150 GB SSD', 'OS: Windows 10 64-bit | CPU: i5-8600 / Ryzen 5 3600 | RAM: 16 GB | GPU: RTX 3060 | Storage: 150 GB SSD', 'HFWX', 6],
    ['The Last of Us Part I', 'Action-Adventure', 'Sony Interactive Entertainment', 59.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1888930/header.jpg', 'Experience the emotional storytelling and unforgettable characters of Joel and Ellie in a ravaged civilization.', 'OS: Windows 10 64-bit | CPU: Ryzen 5 1500X / i7-4770K | RAM: 16 GB | GPU: RX 470 / GTX 970 | Storage: 100 GB SSD', 'OS: Windows 10 64-bit | CPU: Ryzen 5 3600X / i7-8700 | RAM: 16 GB | GPU: RX 5700 XT / RTX 2070 Super | Storage: 100 GB SSD', 'TLU1', 6],
    ['The Last of Us Part II Remastered', 'Action-Adventure', 'Sony Interactive Entertainment', 49.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/2531310/header.jpg', 'Five years after their dangerous journey across the post-pandemic United States, Ellie and Joel settle in Jackson.', 'OS: Windows 10 64-bit | CPU: i3-8100 / Ryzen 3 1300X | RAM: 16 GB | GPU: GTX 1650 / RX 5500 XT | Storage: 150 GB SSD', 'OS: Windows 11 64-bit | CPU: i5-8600 / Ryzen 5 3600 | RAM: 16 GB | GPU: RTX 3060 / RX 5700 | Storage: 150 GB SSD', 'TLU2', 6],
    ['Resident Evil 4 (2023)', 'Horror', 'Capcom', 39.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/2050650/header.jpg', 'Survival is just the beginning. Reimagined survival horror following Leon S. Kennedy on a desperate rescue mission.', 'OS: Windows 10 64-bit | CPU: Ryzen 3 1200 / i5-7500 | RAM: 8 GB | GPU: RX 560 / GTX 1050 Ti | Storage: 67 GB', 'OS: Windows 10 64-bit | CPU: Ryzen 5 3600 / i7-8700 | RAM: 16 GB | GPU: RX 5700 / GTX 1070 | Storage: 67 GB SSD', 'RE4R', 7],
    ['Resident Evil 2 (2019)', 'Horror', 'Capcom', 39.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/883710/header.jpg', 'A deadly virus engulfs the residents of Raccoon City in September 1998, plunging the city into chaos.', 'OS: Windows 10 64-bit | CPU: i5-4460 / FX-6300 | RAM: 8 GB | GPU: GTX 760 / R7 260x | Storage: 26 GB', 'OS: Windows 10 64-bit | CPU: i7-3770 / FX-9590 | RAM: 8 GB | GPU: GTX 1060 / RX 480 | Storage: 26 GB SSD', 'RE2R', 7],
    ['Resident Evil Village', 'Horror', 'Capcom', 39.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1196590/header.jpg', 'Experience survival horror like never before in the 8th major installment of the Resident Evil franchise.', 'OS: Windows 10 64-bit | CPU: Ryzen 3 1200 / i5-7500 | RAM: 8 GB | GPU: RX 560 / GTX 1050 Ti | Storage: 35 GB', 'OS: Windows 10 64-bit | CPU: Ryzen 5 3600 / i7-8700 | RAM: 16 GB | GPU: RX 5700 / GTX 1070 | Storage: 35 GB SSD', 'REV8', 6],
    ['Resident Evil Requiem', 'Horror', 'Capcom', 69.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/3764200/header.jpg', 'A chilling new chapter of survival horror in the Resident Evil universe with next-gen atmosphere and tense encounters.', 'OS: Windows 10 64-bit | CPU: Ryzen 5 3600 / i5-10400 | RAM: 16 GB | GPU: RTX 2060 / RX 6600 | Storage: 70 GB SSD', 'OS: Windows 11 64-bit | CPU: Ryzen 7 5800X / i7-12700 | RAM: 16 GB | GPU: RTX 3070 / RX 6800 | Storage: 70 GB SSD', 'RERQ', 6],
    ['Sekiro: Shadows Die Twice', 'Action-Adventure', 'Activision / FromSoftware', 59.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/814380/header.jpg', 'Carve your own clever path to vengeance in Sengoku Japan as the one-armed wolf, a disgraced and disfigured warrior.', 'OS: Windows 10 64-bit | CPU: i3-2100 / FX-6300 | RAM: 4 GB | GPU: GTX 760 / HD 7950 | Storage: 25 GB', 'OS: Windows 10 64-bit | CPU: i5-2500K / Ryzen 5 1400 | RAM: 8 GB | GPU: GTX 970 / RX 570 | Storage: 25 GB SSD', 'SEKR', 7],
    ['Dark Souls III', 'Action RPG', 'Bandai Namco / FromSoftware', 59.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/374320/header.jpg', 'As fires fade and the world falls into ruin, journey into a universe filled with more colossal enemies and environments.', 'OS: Windows 10 64-bit | CPU: i3-2100 / FX-6300 | RAM: 4 GB | GPU: GTX 750 Ti / HD 7950 | Storage: 25 GB', 'OS: Windows 10 64-bit | CPU: i7-3770 / FX-8350 | RAM: 8 GB | GPU: GTX 970 / R9 series | Storage: 25 GB SSD', 'DS3X', 7],
    ['Star Wars Jedi: Fallen Order', 'Action-Adventure', 'Electronic Arts', 39.99, 'EA App', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1172380/header.jpg', 'A galaxy-spanning adventure awaits in this third-person action-adventure title following Jedi Padawan Cal Kestis.', 'OS: Windows 10 64-bit | CPU: FX-6100 / i3-3220 | RAM: 8 GB | GPU: HD 7750 / GTX 650 | Storage: 55 GB', 'OS: Windows 10 64-bit | CPU: Ryzen 7 1700 / i7-6700K | RAM: 16 GB | GPU: RX Vega 56 / GTX 1070 | Storage: 55 GB SSD', 'SWJF', 6],
    ['Star Wars Battlefront II', 'FPS', 'Electronic Arts', 39.99, 'EA App', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1237950/header.jpg', 'Put your mastery of the blaster, lightsaber, and Force to the test offline and online in Star Wars Battlefront II.', 'OS: Windows 10 64-bit | CPU: FX 6350 / i5-6600K | RAM: 8 GB | GPU: HD 7850 / GTX 660 | Storage: 60 GB', 'OS: Windows 10 64-bit | CPU: FX 8350 / i7-6700 | RAM: 16 GB | GPU: RX 480 / GTX 1060 | Storage: 60 GB SSD', 'SWB2', 6],
    ["Assassin's Creed Odyssey", 'Action RPG', 'Ubisoft', 59.99, 'Ubisoft Connect', 'https://cdn.cloudflare.steamstatic.com/steam/apps/812140/header.jpg', 'Choose your fate in Ancient Greece as an outcast Spartan mercenary forging a legend across the Aegean Sea.', 'OS: Windows 10 64-bit | CPU: FX 6300 / i5-2400 | RAM: 8 GB | GPU: R9 285 / GTX 660 | Storage: 46 GB', 'OS: Windows 10 64-bit | CPU: Ryzen 5 1400 / i7-3770 | RAM: 8 GB | GPU: R9 290 / GTX 970 | Storage: 46 GB SSD', 'ACOD', 6],
    ["Assassin's Creed Valhalla", 'Action RPG', 'Ubisoft', 59.99, 'Ubisoft Connect', 'https://cdn.cloudflare.steamstatic.com/steam/apps/2208920/header.jpg', 'Become Eivor, a legendary Viking warrior raised on tales of battle and glory, raiding across England’s Dark Ages.', 'OS: Windows 10 64-bit | CPU: Ryzen 3 1200 / i5-4460 | RAM: 8 GB | GPU: R9 380 / GTX 960 | Storage: 160 GB SSD', 'OS: Windows 10 64-bit | CPU: Ryzen 5 1600 / i7-6700 | RAM: 8 GB | GPU: RX 570 / GTX 1060 | Storage: 160 GB SSD', 'ACVH', 6],
    ['Far Cry 5', 'FPS', 'Ubisoft', 59.99, 'Ubisoft Connect', 'https://cdn.cloudflare.steamstatic.com/steam/apps/552520/header.jpg', 'Welcome to Hope County, Montana, land of the free and the brave, but also home to a fanatical doomsday cult.', 'OS: Windows 10 64-bit | CPU: i5-2400 / FX-6300 | RAM: 8 GB | GPU: GTX 670 / R9 270 | Storage: 40 GB', 'OS: Windows 10 64-bit | CPU: i7-4770 / Ryzen 5 1600 | RAM: 8 GB | GPU: GTX 970 / R9 290X | Storage: 40 GB SSD', 'FC5X', 6],
    ['Watch Dogs: Legion', 'Action-Adventure', 'Ubisoft', 59.99, 'Ubisoft Connect', 'https://cdn.cloudflare.steamstatic.com/steam/apps/2239550/header.jpg', 'Build a resistance from virtually anyone you see as you hack, infiltrate, and fight to take back a near-future London.', 'OS: Windows 10 64-bit | CPU: i5-4460 / Ryzen 5 1400 | RAM: 8 GB | GPU: GTX 970 / R9 290X | Storage: 80 GB', 'OS: Windows 10 64-bit | CPU: i7-4790 / Ryzen 5 1600 | RAM: 8 GB | GPU: GTX 1060 / RX 480 | Storage: 80 GB SSD', 'WDLG', 6],
    ['Ghost Recon: Wildlands', 'FPS', 'Ubisoft', 49.99, 'Ubisoft Connect', 'https://cdn.cloudflare.steamstatic.com/steam/apps/460930/header.jpg', 'Create a team with up to 3 friends in Tom Clancy’s Ghost Recon Wildlands and enjoy the ultimate military shooter.', 'OS: Windows 10 64-bit | CPU: i5-2400S / FX-4320 | RAM: 6 GB | GPU: GTX 660 / R9 270X | Storage: 69 GB', 'OS: Windows 10 64-bit | CPU: i7-3770 / FX-8350 | RAM: 8 GB | GPU: GTX 970 / R9 290X | Storage: 69 GB SSD', 'GRWL', 6],
    ['Doom Eternal', 'FPS', 'Bethesda Softworks', 39.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/782330/header.jpg', 'Become the Slayer in an epic single-player campaign to conquer demons across dimensions and stop the destruction of Earth.', 'OS: Windows 10 64-bit | CPU: i5-6600K / Ryzen 3 1300X | RAM: 8 GB | GPU: GTX 1050 Ti / RX 470 | Storage: 80 GB', 'OS: Windows 10 64-bit | CPU: i7-6700K / Ryzen 7 1800X | RAM: 8 GB | GPU: RTX 2060 / RX Vega 56 | Storage: 80 GB SSD', 'DOOM', 8],
    ['Halo Infinite', 'FPS', 'Xbox Game Studios', 59.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1240440/header.jpg', 'Step inside the armor of humanity’s greatest hero to explore the expansive Zeta Halo ring and confront the Banished.', 'OS: Windows 10 64-bit | CPU: Ryzen 5 1600 / i5-4440 | RAM: 8 GB | GPU: RX 570 / GTX 1050 Ti | Storage: 50 GB', 'OS: Windows 10 64-bit | CPU: Ryzen 7 3700X / i7-9700K | RAM: 16 GB | GPU: RX 5700 XT / RTX 2070 | Storage: 50 GB SSD', 'HALO', 6],
    ['Halo: The Master Chief Collection', 'FPS', 'Xbox Game Studios', 39.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/976730/header.jpg', 'The Master Chief’s iconic journey includes six classic Halo games built for PC and collected in a single integrated experience.', 'OS: Windows 10 64-bit | CPU: i7-975 / Phenom II X6 | RAM: 8 GB | GPU: GTS 450 / HD 5770 | Storage: 43 GB', 'OS: Windows 10 64-bit | CPU: i5-3450 / FX-6350 | RAM: 8 GB | GPU: GTX 770 / RX 480 | Storage: 43 GB SSD', 'HMCC', 7],
    ['Call of Duty: Modern Warfare', 'FPS', 'Activision', 59.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/2000950/header.jpg', 'Prepare to go dark in Call of Duty: Modern Warfare featuring visceral tactical campaign missions and intense multiplayer.', 'OS: Windows 10 64-bit | CPU: i3-4340 / FX-6300 | RAM: 8 GB | GPU: GTX 670 / HD 7950 | Storage: 175 GB', 'OS: Windows 10 64-bit | CPU: i5-2500K / Ryzen R5 1600X | RAM: 12 GB | GPU: GTX 970 / RX 580 | Storage: 175 GB SSD', 'CODM', 6],
    ['Call of Duty: Black Ops Cold War', 'FPS', 'Activision', 59.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1985810/header.jpg', 'Drop into the depths of the Cold War’s volatile geopolitical battle of the early 1980s across campaign, MP, and Zombies.', 'OS: Windows 10 64-bit | CPU: i3-4340 / FX-6300 | RAM: 8 GB | GPU: GTX 670 / RX 560 | Storage: 175 GB', 'OS: Windows 10 64-bit | CPU: i5-2500K / Ryzen 5 1600X | RAM: 12 GB | GPU: GTX 970 / RX 580 | Storage: 175 GB SSD', 'CODC', 6],
    ['Battlefield 1', 'FPS', 'Electronic Arts', 39.99, 'EA App', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1238840/header.jpg', 'Experience the dawn of all-out war across dynamic Great War battlefields, massive Behemoths, and War Stories.', 'OS: Windows 10 64-bit | CPU: i5-6600K / FX-6350 | RAM: 8 GB | GPU: GTX 660 / HD 7850 | Storage: 50 GB', 'OS: Windows 10 64-bit | CPU: i7-4790 / FX 8350 | RAM: 16 GB | GPU: GTX 1060 / RX 480 | Storage: 50 GB SSD', 'BF1X', 7],
    ['Battlefield V', 'FPS', 'Electronic Arts', 49.99, 'EA App', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1238810/header.jpg', 'Enter mankind’s greatest conflict with Battlefield V as the series goes back to its roots in a portrayal of World War 2.', 'OS: Windows 10 64-bit | CPU: i5-6600K / FX-8350 | RAM: 8 GB | GPU: GTX 1050 / RX 560 | Storage: 50 GB', 'OS: Windows 10 64-bit | CPU: i7-4790 / Ryzen 3 1300X | RAM: 12 GB | GPU: GTX 1060 / RX 580 | Storage: 50 GB SSD', 'BF5X', 6],
    ['Battlefield 6', 'FPS', 'Electronic Arts', 69.99, 'EA App', 'https://cdn.cloudflare.steamstatic.com/steam/apps/2807960/header.jpg', 'Next-generation large-scale combined arms warfare featuring destructible environments and squad-based tactical combat.', 'OS: Windows 10 64-bit | CPU: i5-8400 / Ryzen 5 2600 | RAM: 16 GB | GPU: RTX 2060 / RX 5600 XT | Storage: 85 GB SSD', 'OS: Windows 11 64-bit | CPU: i7-10700 / Ryzen 7 3700X | RAM: 16 GB | GPU: RTX 3060 Ti / RX 6700 XT | Storage: 85 GB SSD', 'BF6X', 6],
    ['Monster Hunter: World', 'Action RPG', 'Capcom', 29.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/582010/header.jpg', 'Battle gigantic monsters in epic environments as a hunter charting a newly discovered continent.', 'OS: Windows 10 64-bit | CPU: i5-4460 / FX-6300 | RAM: 8 GB | GPU: GTX 760 / R7 260x | Storage: 52 GB', 'OS: Windows 10 64-bit | CPU: i7-3770 / Ryzen 5 1500X | RAM: 8 GB | GPU: GTX 1060 / RX 570X | Storage: 52 GB SSD', 'MHW1', 8],
    ['Final Fantasy VII Remake', 'RPG', 'Square Enix', 69.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1462040/header.jpg', 'Cloud Strife, an ex-SOLDIER operative, descends on the mako-powered city of Midgar in this modern reimagining.', 'OS: Windows 10 64-bit | CPU: i5-3330 / FX-8350 | RAM: 8 GB | GPU: GTX 780 / RX 480 | Storage: 100 GB', 'OS: Windows 10 64-bit | CPU: i7-3770 / Ryzen 3 3100 | RAM: 12 GB | GPU: GTX 1080 / RX 5700 | Storage: 100 GB SSD', 'FF7M', 6],
    ['Final Fantasy XV', 'RPG', 'Square Enix', 34.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/637650/header.jpg', 'Take the journey, now in ultimate quality, as Crown Prince Noctis and his companions fight to reclaim their homeland.', 'OS: Windows 10 64-bit | CPU: i5-2500 / FX-6100 | RAM: 8 GB | GPU: GTX 760 / R9 280 | Storage: 100 GB', 'OS: Windows 10 64-bit | CPU: i7-3770 / FX-8350 | RAM: 16 GB | GPU: GTX 1060 / RX 480 | Storage: 100 GB SSD', 'FF15', 7],
    ['NieR: Automata', 'Action RPG', 'Square Enix', 39.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/524220/header.jpg', 'Invaders from another world attack without warning, unleashing machine lifeforms in a war fought by YoRHa androids.', 'OS: Windows 10 64-bit | CPU: i3-2100 / A8-6500 | RAM: 4 GB | GPU: GTX 770 / R9 270X | Storage: 50 GB', 'OS: Windows 10 64-bit | CPU: i5-4670 / A10-7850K | RAM: 8 GB | GPU: GTX 980 / R9 380X | Storage: 50 GB SSD', 'NIER', 7],
    ['Persona 5 Royal', 'RPG', 'SEGA / Atlus', 59.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1687950/header.jpg', 'Don the mask and join the Phantom Thieves of Hearts as they stage grand heists and infiltrate the minds of the corrupt.', 'OS: Windows 10 64-bit | CPU: i7-4790 / Ryzen 5 1500X | RAM: 8 GB | GPU: GTX 650 Ti / R7 360 | Storage: 41 GB', 'OS: Windows 10 64-bit | CPU: i7-4790 / Ryzen 5 1500X | RAM: 8 GB | GPU: GTX 760 / RX 560 | Storage: 41 GB SSD', 'P5RY', 7],
    ['Persona 3 Reload', 'RPG', 'SEGA / Atlus', 69.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/2161700/header.jpg', 'Step into the shoes of a transfer student thrust into an unexpected fate and awaken the power of Persona.', 'OS: Windows 10 64-bit | CPU: i5-2300 / Ryzen 3 1200 | RAM: 8 GB | GPU: GTX 650 Ti / R7 370 | Storage: 45 GB', 'OS: Windows 10 64-bit | CPU: i7-4790 / Ryzen 5 1400 | RAM: 8 GB | GPU: GTX 1650 / R9 290X | Storage: 45 GB SSD', 'P3RL', 6],
    ['Street Fighter 6', 'Fighting', 'Capcom', 59.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1364780/header.jpg', 'Next evolution of the iconic fighting series featuring World Tour, Fighting Ground, and Battle Hub online arenas.', 'OS: Windows 10 64-bit | CPU: i5-7500 / Ryzen 3 1200 | RAM: 8 GB | GPU: GTX 1060 6GB / RX 580 | Storage: 60 GB', 'OS: Windows 11 64-bit | CPU: i7-8700 / Ryzen 5 3600 | RAM: 16 GB | GPU: RTX 2070 / RX 5700 XT | Storage: 60 GB SSD', 'SF6X', 6],
    ['Tekken 8', 'Fighting', 'Bandai Namco', 69.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1778820/header.jpg', 'Fist Meets Fate in TEKKEN 8, featuring completely redesigned character visuals and aggressive Heat System combat.', 'OS: Windows 10 64-bit | CPU: i5-6600K / Ryzen 5 1600 | RAM: 8 GB | GPU: GTX 1050 Ti / R9 380X | Storage: 100 GB', 'OS: Windows 10 64-bit | CPU: i7-7700K / Ryzen 5 2600 | RAM: 16 GB | GPU: RTX 2070 / RX 5700 XT | Storage: 100 GB SSD', 'TEK8', 6],
    ['Mortal Kombat 1', 'Fighting', 'Warner Bros. Games', 49.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1971870/header.jpg', 'Discover a reborn Mortal Kombat Universe created by the Fire God Liu Kang with Kameo Fighters and cinematic story.', 'OS: Windows 10 64-bit | CPU: i5-6600 / Ryzen 3 3100 | RAM: 8 GB | GPU: GTX 980 / RX 470 | Storage: 100 GB', 'OS: Windows 10 64-bit | CPU: i5-8400 / Ryzen 5 3600X | RAM: 8 GB | GPU: GTX 1080 Ti / RX 5700 XT | Storage: 100 GB SSD', 'MK1X', 6],
    ['Dying Light 2 Stay Human', 'Action RPG', 'Techland', 59.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/534380/header.jpg', 'The virus won and civilization has fallen back to the Dark Ages. Use agility and combat skills to survive The City.', 'OS: Windows 10 64-bit | CPU: i3-9100 / Ryzen 3 2300X | RAM: 8 GB | GPU: GTX 1050 Ti / RX 560 | Storage: 60 GB SSD', 'OS: Windows 10 64-bit | CPU: i5-8600K / Ryzen 5 3600X | RAM: 16 GB | GPU: RTX 2060 / RX Vega 56 | Storage: 60 GB SSD', 'DL2H', 6],
    ['Metro Exodus', 'FPS', 'Deep Silver', 29.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/412020/header.jpg', 'Flee the shattered ruins of the Moscow Metro and embark on an epic, continent-spanning journey across post-apocalyptic Russia.', 'OS: Windows 10 64-bit | CPU: i5-4440 | RAM: 8 GB | GPU: GTX 670 / HD 7870 | Storage: 59 GB', 'OS: Windows 10 64-bit | CPU: i7-4770K | RAM: 8 GB | GPU: GTX 1070 / RX Vega 56 | Storage: 59 GB SSD', 'METR', 7],
    ['Control', 'Action-Adventure', '505 Games', 39.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/870780/header.jpg', 'After a secretive agency in New York is invaded by an otherworldly threat, Jesse Faden becomes the new Director.', 'OS: Windows 10 64-bit | CPU: i5-4690 / FX 4350 | RAM: 8 GB | GPU: GTX 780 / R9 280X | Storage: 42 GB', 'OS: Windows 10 64-bit | CPU: i5-7600K / Ryzen 5 1600X | RAM: 16 GB | GPU: GTX 1660 / RX 580 | Storage: 42 GB SSD', 'CTRL', 7],
    ['Borderlands 3', 'FPS', '2K Games', 59.99, 'Steam', 'https://cdn.cloudflare.steamstatic.com/steam/apps/397540/header.jpg', 'The original shooter-looter returns, packing bazillions of guns and a mayhem-fueled adventure across new worlds.', 'OS: Windows 10 64-bit | CPU: FX-8350 / i5-3570 | RAM: 6 GB | GPU: HD 7970 / GTX 680 | Storage: 75 GB', 'OS: Windows 10 64-bit | CPU: Ryzen 5 2600 / i7-4770 | RAM: 16 GB | GPU: RX 590 / GTX 1060 | Storage: 75 GB SSD', 'BL3X', 7],
  ];

  db.exec('BEGIN IMMEDIATE');
  try {
    for (const [title, catName, pub, price, plat, img, desc, reqMin, reqRec, prefix, keyCount] of games50) {
      const existing = existsGame.get(title);
      if (existing) {
        updImg.run(img, getCatId(catName), price, plat, existing.id);
      } else {
        const res = insGame.run(title, getCatId(catName), pub, price, plat, desc, reqMin, reqRec, img);
        for (let i = 0; i < keyCount; i++) {
          insKey.run(res.lastInsertRowid, supId, makeKey(prefix));
        }
      }
    }
    db.exec("UPDATE games SET active = 0 WHERE COALESCE(image_url, '') = ''");
    db.exec('COMMIT');
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
})();

// Sync demo accounts (Rohit, Saurav, Sumit, Ashwani) with password test123!
(function syncDemoAccounts() {
  const pwHash = hashPass('test123!');
  const accounts = [
    { oldUser: 'admin', name: 'Rohit', username: 'rohit', email: 'rohit@vaultkey.local', role: 'admin', perms: ALL_PERMS },
    { oldUser: 'jordan', name: 'Saurav', username: 'saurav', email: 'saurav@vaultkey.local', role: 'staff', perms: ALL_PERMS },
    { oldUser: 'elena', name: 'Sumit', username: 'sumit', email: 'sumit@vaultkey.local', role: 'staff', perms: ['manage_catalog', 'manage_orders'] },
    { oldUser: 'maya', name: 'Ashwani', username: 'ashwani', email: 'ashwani@example.com', role: 'customer', perms: [] },
  ];
  const find = db.prepare('SELECT id FROM users WHERE username=? OR username=?');
  const upd = db.prepare('UPDATE users SET name=?, username=?, email=?, password_hash=?, role=?, permissions=?, active=1 WHERE id=?');
  for (const a of accounts) {
    const u = find.get(a.username, a.oldUser);
    if (u) upd.run(a.name, a.username, a.email, pwHash, a.role, JSON.stringify(a.perms), u.id);
  }
})();


function parsePerms(raw) {
  try {
    const arr = JSON.parse(raw || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function publicUser(u) {
  return {
    id: u.id,
    name: u.name,
    username: u.username,
    email: u.email,
    phone: u.phone || '',
    role: u.role,
    permissions: u.role === 'admin' ? ALL_PERMS : parsePerms(u.permissions),
    created_at: u.created_at,
  };
}

function hasPerm(user, perm) {
  if (!user) return false;
  if (user.role === 'admin') return true;
  if (user.role !== 'staff') return false;
  return parsePerms(user.permissions_raw || JSON.stringify(user.permissions || [])).includes(perm);
}

/* ---------------- Demo wallet: simulated phone payments for the web store's QR checkout ---------------- */
// shortcut: one shared wallet, kept in memory, and the browser states the amount; real sales need a payment provider and server-side orders.
const DEMO_PIN = '1234'; // keep in step with the README
const PAY_TTL = 5 * 60 * 1000;
const payments = new Map();
let walletBalance = 500;

// Address a phone can open: localhost only works on this computer, so use its network address instead.
function phoneOrigin(req) {
  if (process.env.PUBLIC_URL) return process.env.PUBLIC_URL.replace(/\/+$/, '');
  const proto = req.headers['x-forwarded-proto'] === 'https' ? 'https' : 'http';
  const host = req.headers.host || `localhost:${PORT}`;
  if (!/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(host)) return `${proto}://${host}`;
  const nets = Object.entries(os.networkInterfaces())
    .filter(([name]) => !/virtual|vethernet|vmware|vbox|wsl|docker|vpn|tailscale/i.test(name))
    .flatMap(([name, list]) => list.map((n) => ({ ...n, name })))
    .filter((n) => n.family === 'IPv4' && !n.internal && !n.address.startsWith('169.254.'));
  const net = nets.find((n) => /wi-?fi|wlan|wireless/i.test(n.name)) || nets[0];
  return net ? `http://${net.address}:${PORT}` : `http://${host}`;
}

async function demoPay(req, route, body, send) {
  const view = (pay) => ({ ...pay, balance: walletBalance });

  if (!route) {
    if (req.method !== 'POST') return send(405, { error: 'Use POST.' });
    const b = await body();
    const amount = Math.round(Number(b.amount) * 100) / 100;
    if (!/^ORD-\d{1,12}$/.test(b.orderId || '') || !(amount > 0 && amount <= 100000) || !['eSewa', 'Khalti'].includes(b.method)) {
      return send(400, { error: 'Invalid order, amount or payment method.' });
    }
    if (payments.size >= 1000) payments.delete(payments.keys().next().value); // oldest first
    const token = crypto.randomBytes(12).toString('base64url');
    const pay = { orderId: b.orderId, amount, method: b.method, status: 'waiting', expiresAt: Date.now() + PAY_TTL };
    payments.set(token, pay);
    return send(201, { ...view(pay), token, url: `${phoneOrigin(req)}/pay.html#${token}` });
  }

  const [token, action] = route.split('/');
  const pay = payments.get(token);
  if (!pay) return send(404, { error: 'Payment not found.' });
  const b = req.method === 'POST' ? await body() : null;
  if (pay.status === 'waiting' && Date.now() > pay.expiresAt) pay.status = 'expired';

  if (!action && req.method === 'GET') return send(200, view(pay));
  if (action === 'cancel' && b) {
    if (pay.status === 'waiting') pay.status = 'cancelled';
    return send(200, view(pay)); // an already paid result is returned, never lost
  }
  if (action === 'pay' && b) {
    if (pay.status !== 'waiting') return send(200, view(pay)); // each QR code is settled once
    if (!/^\d{4}$/.test(b.pin || '')) return send(400, { error: 'Enter the 4-digit PIN.' });
    if (b.pin !== DEMO_PIN) Object.assign(pay, { status: 'failed', reason: 'Wrong PIN.' });
    else if (pay.amount > walletBalance) Object.assign(pay, { status: 'failed', reason: 'Not enough balance in the wallet.' });
    else {
      walletBalance = Math.round((walletBalance - pay.amount) * 100) / 100;
      Object.assign(pay, { status: 'paid', reference: `DW-${crypto.randomBytes(4).toString('hex').toUpperCase()}` });
    }
    return send(200, view(pay));
  }
  return send(404, { error: 'API route not found.' });
}

const server = http.createServer(async (req, res) => {
  const send = (status, obj, headers = {}) => {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers });
    res.end(JSON.stringify(obj));
  };

  const cookie = (req.headers.cookie || '').match(/(?:^|; )vaultkey_session=([^;]+)/)?.[1];
  const token = cookie ? decodeURIComponent(cookie) : '';
  const row = token
    ? db.prepare('SELECT u.* FROM auth_sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires>? AND u.active=1')
        .get(crypto.createHash('sha256').update(token).digest('hex'), Date.now())
    : null;
  const user = row ? { ...publicUser(row), permissions_raw: row.permissions } : null;

  const need = (roles) => {
    if (!user) {
      send(401, { error: 'Please sign in to continue.' });
      return false;
    }
    if (roles && !roles.includes(user.role)) {
      send(403, { error: 'Your account does not have access to this action.' });
      return false;
    }
    return true;
  };

  const body = () => new Promise((resolve, reject) => {
    let s = '';
    req.on('data', (c) => {
      s += c;
      if (s.length > 1e6) reject(Error('Request too large'));
    });
    req.on('end', () => {
      try {
        resolve(s ? JSON.parse(s) : {});
      } catch {
        reject(Error('Invalid JSON'));
      }
    });
  });

  try {
    const url = new URL(req.url, 'http://localhost');
    const p = url.pathname;

    if (p.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method) && req.headers.origin && req.headers.host && new URL(req.headers.origin).host !== req.headers.host) {
      return send(403, { error: 'Request origin rejected.' });
    }

    if (p === '/api/demo-pay' || p.startsWith('/api/demo-pay/')) return await demoPay(req, p.slice('/api/demo-pay/'.length), body, send);

    if (p === '/api/auth/register' && req.method === 'POST') {
      const b = await body();
      if (!b.name?.trim() || !/^\w{3,24}$/.test(b.username || '') || !/^\S+@\S+\.\S+$/.test(b.email || '') || (b.password || '').length < 8 || b.password !== b.confirm) {
        return send(400, { error: 'Enter your name, a 3–24 character username, valid email, and matching password of at least 8 characters.' });
      }
      try {
        db.prepare('INSERT INTO users(name,username,email,phone,password_hash,role,permissions) VALUES(?,?,?,?,?,?,?)')
          .run(b.name.trim(), b.username, b.email, b.phone || '', hashPass(b.password), 'customer', '[]');
      } catch {
        return send(409, { error: 'That username or email is already registered.' });
      }
      return loginBy(b.username, b.password);
    }

    if (p === '/api/auth/login' && req.method === 'POST') {
      const b = await body();
      return loginBy(b.identity, b.password);
    }

    function loginBy(identity, password) {
      const u = db.prepare('SELECT * FROM users WHERE (username=? OR email=?) AND active=1').get(identity || '', identity || '');
      if (!u || !verifyPass(password || '', u.password_hash)) {
        return send(401, { error: 'The username/email or password is incorrect.' });
      }
      const t = crypto.randomBytes(32).toString('base64url');
      db.prepare('INSERT INTO auth_sessions VALUES(?,?,?)')
        .run(crypto.createHash('sha256').update(t).digest('hex'), u.id, Date.now() + 7 * 86400000);
      res.setHeader('Set-Cookie', `vaultkey_session=${t}; HttpOnly; SameSite=Lax; Path=/; Max-Age=604800${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`);
      return send(200, { user: publicUser(u) });
    }

    if (p === '/api/auth/logout' && req.method === 'POST') {
      if (token) db.prepare('DELETE FROM auth_sessions WHERE token_hash=?').run(crypto.createHash('sha256').update(token).digest('hex'));
      return send(200, { ok: true }, { 'Set-Cookie': 'vaultkey_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0' });
    }

    if (p === '/api/me' && req.method === 'GET') {
      return send(200, { user: user ? publicUser(user) : null });
    }

    if (p === '/api/profile' && req.method === 'PUT') {
      if (!need()) return;
      const b = await body();
      if (!b.name?.trim() || !/^\w{3,24}$/.test(b.username || '') || !/^\S+@\S+\.\S+$/.test(b.email || '')) {
        return send(400, { error: 'Enter a valid name, username and email.' });
      }
      try {
        db.prepare('UPDATE users SET name=?,username=?,email=?,phone=? WHERE id=?')
          .run(b.name.trim(), b.username, b.email, b.phone || '', user.id);
      } catch {
        return send(409, { error: 'That username or email is already in use.' });
      }
      const updated = db.prepare('SELECT * FROM users WHERE id=?').get(user.id);
      return send(200, { user: publicUser(updated) });
    }

    if (p === '/api/password' && req.method === 'POST') {
      if (!need()) return;
      const b = await body();
      const old = db.prepare('SELECT password_hash FROM users WHERE id=?').get(user.id);
      if (!verifyPass(b.current || '', old.password_hash)) return send(400, { error: 'Current password is incorrect.' });
      if ((b.password || '').length < 8 || b.password !== b.confirm) {
        return send(400, { error: 'New passwords must match and contain at least 8 characters.' });
      }
      db.prepare('UPDATE users SET password_hash=? WHERE id=?').run(hashPass(b.password), user.id);
      db.prepare('DELETE FROM auth_sessions WHERE user_id=?').run(user.id);
      return send(200, { ok: true }, { 'Set-Cookie': 'vaultkey_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0' });
    }

    if (p === '/api/data' && req.method === 'GET') {
      const section = url.searchParams.get('section') || 'catalog';
      const valid = ['catalog', 'orders', 'keys', 'admin_catalog', 'inventory', 'admin_orders', 'reports', 'users', 'settings'];
      if (!valid.includes(section)) return send(404, { error: 'Unknown section.' });

      // Keep the game storefront discoverable without an account. Purchases and
      // all account data remain protected by the authenticated actions below.
      if (section !== 'catalog' && !need()) return;

      if (section === 'users' && user.role !== 'admin') return send(403, { error: 'Admin access required.' });
      if (section === 'admin_catalog' && !hasPerm(user, 'manage_catalog')) return send(403, { error: 'Catalog permission required.' });
      if (section === 'inventory' && !hasPerm(user, 'manage_inventory')) return send(403, { error: 'Inventory permission required.' });
      if (section === 'admin_orders' && !hasPerm(user, 'manage_orders')) return send(403, { error: 'Order management permission required.' });
      if (section === 'reports' && !hasPerm(user, 'view_reports')) return send(403, { error: 'Reports permission required.' });

      return send(200, dataFor(section, user));
    }

    if (p.startsWith('/api/') && req.method === 'POST') {
      if (!need()) return;
      const action = p.slice(5);
      const b = await body();
      return doAction(action, b, user, send);
    }

    if (p.startsWith('/api/')) return send(404, { error: 'API route not found.' });

    const publicDir = path.resolve(ROOT, 'public');
    const rel = p === '/' ? 'index.html' : decodeURIComponent(p.slice(1));
    const resolved = path.resolve(publicDir, rel);
    // Stay inside public/ (trailing separator blocks sibling dirs like public-x) and never serve dotfiles such as public/.git.
    if (!resolved.startsWith(publicDir + path.sep) || rel.split(/[\\/]/).some((seg) => seg.startsWith('.'))) {
      return send(404, { error: 'Not found' });
    }
    const stat = fs.statSync(resolved, { throwIfNoEntry: false });
    if (!stat?.isFile()) return send(404, { error: 'Not found' }); // directories used to crash the stream
    const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.json': 'application/json' };
    res.writeHead(200, {
      'Content-Type': types[path.extname(resolved).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    });
    return fs.createReadStream(resolved).on('error', () => res.destroy()).pipe(res);
  } catch (e) {
    console.error(e);
    return send(500, { error: 'Something went wrong. Please try again.' });
  }
});

function dataFor(s, user) {
  const all = (q, ...a) => db.prepare(q).all(...a);
  const one = (q, ...a) => db.prepare(q).get(...a);

  if (s === 'catalog') {
    const games = all(`
      SELECT g.*, COALESCE(c.name, 'Uncategorized') category,
        (SELECT COUNT(*) FROM digital_keys dk WHERE dk.game_id = g.id AND dk.status = 'Available') stock
      FROM games g
      LEFT JOIN categories c ON c.id = g.category_id
      WHERE g.active = 1
      ORDER BY g.id
    `);
    const categories = all('SELECT * FROM categories ORDER BY name');
    return { games, categories };
  }

  if (s === 'orders' || s === 'keys') {
    const orders = all(`
      SELECT o.*,
        (SELECT group_concat(g.title || ' ×' || oi.quantity, ', ')
         FROM order_items oi JOIN games g ON g.id = oi.game_id
         WHERE oi.order_id = o.id) items_summary
      FROM orders o
      WHERE o.user_id = ?
      ORDER BY o.id DESC
    `, user.id);

    const keys = all(`
      SELECT dk.id, dk.key_code, dk.status, dk.order_id, dk.added_at,
        g.title game_title, g.platforms, o.created_at purchased_at
      FROM digital_keys dk
      JOIN games g ON g.id = dk.game_id
      JOIN orders o ON o.id = dk.order_id
      WHERE o.user_id = ? AND o.payment_status = 'Paid' AND dk.status = 'Sold'
      ORDER BY o.id DESC, dk.id ASC
    `, user.id);

    return { orders, keys };
  }

  if (s === 'admin_catalog') {
    const games = all(`
      SELECT g.*, COALESCE(c.name, 'Uncategorized') category,
        (SELECT COUNT(*) FROM digital_keys dk WHERE dk.game_id = g.id AND dk.status = 'Available') stock
      FROM games g
      LEFT JOIN categories c ON c.id = g.category_id
      ORDER BY g.id DESC
    `);
    const categories = all(`
      SELECT c.*, (SELECT COUNT(*) FROM games g WHERE g.category_id = c.id) game_count
      FROM categories c
      ORDER BY c.name
    `);
    return { games, categories };
  }

  if (s === 'inventory') {
    const suppliers = all(`
      SELECT s.*, (SELECT COUNT(*) FROM digital_keys dk WHERE dk.supplier_id = s.id) key_count
      FROM suppliers s
      ORDER BY s.name
    `);
    const keys = all(`
      SELECT dk.*, g.title game_title, COALESCE(s.name, 'Direct') supplier_name
      FROM digital_keys dk
      JOIN games g ON g.id = dk.game_id
      LEFT JOIN suppliers s ON s.id = dk.supplier_id
      ORDER BY dk.id DESC
      LIMIT 150
    `);
    const games = all(`
      SELECT g.id, g.title,
        (SELECT COUNT(*) FROM digital_keys dk WHERE dk.game_id = g.id AND dk.status = 'Available') stock
      FROM games g
      ORDER BY g.title
    `);
    return { suppliers, keys, games };
  }

  if (s === 'admin_orders') {
    const orders = all(`
      SELECT o.*, u.name customer_name, u.email customer_email,
        (SELECT group_concat(g.title || ' ×' || oi.quantity, ', ')
         FROM order_items oi JOIN games g ON g.id = oi.game_id
         WHERE oi.order_id = o.id) items_summary,
        (SELECT COUNT(*) FROM digital_keys dk WHERE dk.order_id = o.id AND dk.status = 'Sold') keys_assigned
      FROM orders o
      JOIN users u ON u.id = o.user_id
      ORDER BY o.id DESC
    `);
    const payments = all(`
      SELECT p.*, u.name customer_name
      FROM payments p
      JOIN users u ON u.id = p.user_id
      ORDER BY p.id DESC
      LIMIT 50
    `);
    return { orders, payments };
  }

  if (s === 'reports') {
    const summary = {
      revenue: one("SELECT COALESCE(SUM(amount), 0) n FROM payments WHERE status='Paid'").n,
      paid_orders: one("SELECT COUNT(*) n FROM orders WHERE payment_status='Paid'").n,
      pending_orders: one("SELECT COUNT(*) n FROM orders WHERE payment_status='Pending' AND status!='Cancelled'").n,
      keys_sold: one("SELECT COUNT(*) n FROM digital_keys WHERE status='Sold'").n,
      keys_available: one("SELECT COUNT(*) n FROM digital_keys WHERE status='Available'").n,
      low_stock_count: one("SELECT COUNT(*) n FROM games g WHERE g.active=1 AND (SELECT COUNT(*) FROM digital_keys dk WHERE dk.game_id=g.id AND dk.status='Available') <= 3").n,
    };
    const salesByGame = all(`
      SELECT g.id, g.title, COALESCE(c.name, 'Uncategorized') category,
        COALESCE(SUM(CASE WHEN o.payment_status='Paid' THEN oi.quantity ELSE 0 END), 0) units_sold,
        COALESCE(SUM(CASE WHEN o.payment_status='Paid' THEN oi.quantity * oi.price ELSE 0 END), 0) revenue,
        (SELECT COUNT(*) FROM digital_keys dk WHERE dk.game_id = g.id AND dk.status = 'Available') stock
      FROM games g
      LEFT JOIN categories c ON c.id = g.category_id
      LEFT JOIN order_items oi ON oi.game_id = g.id
      LEFT JOIN orders o ON o.id = oi.order_id
      GROUP BY g.id
      ORDER BY revenue DESC, stock ASC
    `);
    const salesByMethod = all(`
      SELECT method, COUNT(*) tx_count, COALESCE(SUM(amount), 0) total
      FROM payments
      WHERE status = 'Paid'
      GROUP BY method
      ORDER BY total DESC
    `);
    return { summary, salesByGame, salesByMethod };
  }

  if (s === 'users') {
    const items = all('SELECT id,name,username,email,phone,role,permissions,active,created_at FROM users ORDER BY id')
      .map((u) => ({ ...u, permissions: parsePerms(u.permissions) }));
    return { items, allPermissions: ALL_PERMS };
  }

  if (s === 'settings') {
    return { profile: publicUser(user) };
  }

  return {};
}

function fulfillOrderKeys(orderId, method) {
  const order = db.prepare('SELECT * FROM orders WHERE id=?').get(orderId);
  if (!order) throw Error('Order not found.');
  if (order.status === 'Cancelled') throw Error('Cannot pay for a cancelled order.');
  if (order.payment_status === 'Paid') throw Error('This order has already been paid.');

  const items = db.prepare('SELECT oi.*, g.title FROM order_items oi JOIN games g ON g.id=oi.game_id WHERE oi.order_id=?').all(orderId);
  const assignKey = db.prepare("UPDATE digital_keys SET status='Sold', order_id=? WHERE id=?");

  for (const item of items) {
    const availKeys = db.prepare("SELECT id FROM digital_keys WHERE game_id=? AND status='Available' ORDER BY id ASC LIMIT ?").all(item.game_id, item.quantity);
    if (availKeys.length < item.quantity) {
      throw Error(`Not enough activation keys in stock for ${item.title} (need ${item.quantity}, available ${availKeys.length}).`);
    }
    for (const k of availKeys) {
      assignKey.run(orderId, k.id);
    }
  }

  db.prepare("UPDATE orders SET status='Fulfilled', payment_status='Paid', payment_method=? WHERE id=?").run(method, orderId);
  const existingPay = db.prepare('SELECT id FROM payments WHERE order_id=?').get(orderId);
  if (existingPay) {
    db.prepare("UPDATE payments SET status='Paid', method=? WHERE id=?").run(method, existingPay.id);
  } else {
    db.prepare("INSERT INTO payments(order_id,user_id,amount,method,status) VALUES(?,?,?,?,'Paid')").run(orderId, order.user_id, order.total, method);
  }
}

function doAction(a, b, user, send) {
  const ok = (x) => send(200, x);
  const bad = (x, s = 400) => send(s, { error: x });
  const transaction = (fn) => {
    db.exec('BEGIN IMMEDIATE');
    try {
      const r = fn();
      db.exec('COMMIT');
      return r;
    } catch (e) {
      db.exec('ROLLBACK');
      throw e;
    }
  };

  // US-08, US-09, US-10: Cart checkout & immediate or pending order creation
  if (a === 'orders/create') {
    if (!Array.isArray(b.items) || !b.items.length) return bad('Add at least one game to your cart.');
    const method = ['Card', 'Digital Wallet', 'Bank Transfer', 'Store Credit'].includes(b.method) ? b.method : 'Card';
    const payNow = b.pay_now !== false;

    try {
      const result = transaction(() => {
        let total = 0;
        const rows = [];
        const CHRISTMAS_DISCOUNT = 0.20;
        for (const x of b.items) {
          const game = db.prepare('SELECT * FROM games WHERE id=? AND active=1').get(Number(x.id));
          const qty = Math.floor(Number(x.quantity));
          if (!game || qty < 1) throw Error('Invalid game selection.');
          const avail = db.prepare("SELECT COUNT(*) n FROM digital_keys WHERE game_id=? AND status='Available'").get(game.id).n;
          if (avail < qty) throw Error(`Only ${avail} key(s) left in stock for ${game.title}.`);
          const unitPrice = Math.round(game.price * (1 - CHRISTMAS_DISCOUNT) * 100) / 100;
          rows.push({ game, qty, unitPrice });
          total += unitPrice * qty;
        }
        total = Math.round(total * 100) / 100;
        const orderRes = db.prepare("INSERT INTO orders(user_id,total,status,payment_method,payment_status) VALUES(?,?,'Pending',?,'Pending')")
          .run(user.id, total, method);
        const orderId = orderRes.lastInsertRowid;

        for (const r of rows) {
          db.prepare('INSERT INTO order_items(order_id,game_id,quantity,price) VALUES(?,?,?,?)')
            .run(orderId, r.game.id, r.qty, r.unitPrice);
        }

        if (payNow) {
          fulfillOrderKeys(orderId, method);
        } else {
          db.prepare("INSERT INTO payments(order_id,user_id,amount,method,status) VALUES(?,?,?,?,'Pending')")
            .run(orderId, user.id, total, method);
        }

        const keys = payNow
          ? db.prepare('SELECT dk.key_code, g.title FROM digital_keys dk JOIN games g ON g.id=dk.game_id WHERE dk.order_id=?').all(orderId)
          : [];
        return { id: orderId, total, paid: payNow, keys };
      });
      return ok(result);
    } catch (e) {
      return bad(e.message);
    }
  }

  // US-09 & US-10: Pay for an existing pending order (Customer for own order, or Staff/Admin with manage_orders)
  if (a === 'orders/pay') {
    const orderId = Number(b.id);
    const method = ['Card', 'Digital Wallet', 'Bank Transfer', 'Store Credit'].includes(b.method) ? b.method : 'Card';
    const order = db.prepare('SELECT * FROM orders WHERE id=?').get(orderId);
    if (!order) return bad('Order not found.', 404);
    if (order.user_id !== user.id && !hasPerm(user, 'manage_orders')) return bad('Access denied.', 403);
    try {
      transaction(() => fulfillOrderKeys(orderId, method));
      const keys = db.prepare('SELECT dk.key_code, g.title FROM digital_keys dk JOIN games g ON g.id=dk.game_id WHERE dk.order_id=?').all(orderId);
      return ok({ ok: true, keys });
    } catch (e) {
      return bad(e.message);
    }
  }

  // US-04: Cancel / Refund an order
  if (a === 'orders/cancel') {
    const orderId = Number(b.id);
    const order = db.prepare('SELECT * FROM orders WHERE id=?').get(orderId);
    if (!order) return bad('Order not found.', 404);
    if (order.user_id !== user.id && !hasPerm(user, 'manage_orders')) return bad('Access denied.', 403);
    if (order.user_id === user.id && order.payment_status === 'Paid' && !hasPerm(user, 'manage_orders')) {
      return bad('Paid orders with delivered keys can only be refunded by staff.', 403);
    }
    try {
      transaction(() => {
        if (order.status === 'Cancelled') throw Error('Order is already cancelled.');
        db.prepare("UPDATE orders SET status='Cancelled', payment_status=CASE WHEN payment_status='Paid' THEN 'Refunded' ELSE 'Pending' END WHERE id=?").run(orderId);
        db.prepare("UPDATE payments SET status=CASE WHEN status='Paid' THEN 'Refunded' ELSE 'Pending' END WHERE order_id=?").run(orderId);
        if (b.release_keys) {
          db.prepare("UPDATE digital_keys SET status='Available', order_id=NULL WHERE order_id=?").run(orderId);
        } else {
          db.prepare("UPDATE digital_keys SET status='Revoked' WHERE order_id=?").run(orderId);
        }
      });
      return ok({ ok: true });
    } catch (e) {
      return bad(e.message);
    }
  }

  // US-02: Manage categories
  if (a === 'categories/save') {
    if (!hasPerm(user, 'manage_catalog')) return bad('Catalog permission required.', 403);
    if (!b.name?.trim()) return bad('Enter a category name.');
    try {
      if (b.id) {
        db.prepare('UPDATE categories SET name=?,description=? WHERE id=?').run(b.name.trim(), b.description || '', Number(b.id));
      } else {
        db.prepare('INSERT INTO categories(name,description) VALUES(?,?)').run(b.name.trim(), b.description || '');
      }
      return ok({ ok: true });
    } catch {
      return bad('Category name already exists.', 409);
    }
  }

  if (a === 'categories/delete') {
    if (!hasPerm(user, 'manage_catalog')) return bad('Catalog permission required.', 403);
    db.prepare('DELETE FROM categories WHERE id=?').run(Number(b.id));
    return ok({ ok: true });
  }

  // US-02: Manage game listings
  if (a === 'games/save') {
    if (!hasPerm(user, 'manage_catalog')) return bad('Catalog permission required.', 403);
    if (!b.title?.trim() || Number(b.price) < 0) return bad('Enter a valid game title and price.');
    const catId = b.category_id ? Number(b.category_id) : null;
    try {
      if (b.id) {
        db.prepare('UPDATE games SET title=?,category_id=?,publisher=?,price=?,platforms=?,description=?,sys_req_min=?,sys_req_rec=?,image_url=?,active=? WHERE id=?')
          .run(b.title.trim(), catId, b.publisher || 'Independent', Number(b.price), b.platforms || 'Steam · Windows', b.description || '', b.sys_req_min || '', b.sys_req_rec || '', b.image_url || '', b.active === false ? 0 : 1, Number(b.id));
      } else {
        db.prepare('INSERT INTO games(title,category_id,publisher,price,platforms,description,sys_req_min,sys_req_rec,image_url) VALUES(?,?,?,?,?,?,?,?,?)')
          .run(b.title.trim(), catId, b.publisher || 'Independent', Number(b.price), b.platforms || 'Steam · Windows', b.description || '', b.sys_req_min || '', b.sys_req_rec || '', b.image_url || '');
      }
      return ok({ ok: true });
    } catch {
      return bad('A game with that title already exists.', 409);
    }
  }

  if (a === 'games/delete') {
    if (!hasPerm(user, 'manage_catalog')) return bad('Catalog permission required.', 403);
    db.prepare('UPDATE games SET active=0 WHERE id=?').run(Number(b.id));
    return ok({ ok: true });
  }

  // US-03: Manage suppliers & digital key inventory
  if (a === 'suppliers/save') {
    if (!hasPerm(user, 'manage_inventory')) return bad('Inventory permission required.', 403);
    if (!b.name?.trim()) return bad('Enter a supplier name.');
    try {
      if (b.id) {
        db.prepare('UPDATE suppliers SET name=?,contact_email=?,website=?,notes=?,active=? WHERE id=?')
          .run(b.name.trim(), b.contact_email || '', b.website || '', b.notes || '', b.active === false ? 0 : 1, Number(b.id));
      } else {
        db.prepare('INSERT INTO suppliers(name,contact_email,website,notes) VALUES(?,?,?,?)')
          .run(b.name.trim(), b.contact_email || '', b.website || '', b.notes || '');
      }
      return ok({ ok: true });
    } catch {
      return bad('Supplier name already exists.', 409);
    }
  }

  if (a === 'keys/add') {
    if (!hasPerm(user, 'manage_inventory')) return bad('Inventory permission required.', 403);
    const gameId = Number(b.game_id);
    const supplierId = b.supplier_id ? Number(b.supplier_id) : null;
    const lines = String(b.keys || '').split(/\r?\n|,/).map((x) => x.trim()).filter(Boolean);
    if (!gameId || !lines.length) return bad('Select a game and enter at least one activation key.');
    try {
      const added = transaction(() => {
        const ins = db.prepare("INSERT INTO digital_keys(game_id,supplier_id,key_code,status) VALUES(?,?,?,'Available')");
        for (const code of lines) ins.run(gameId, supplierId, code);
        return lines.length;
      });
      return ok({ added });
    } catch {
      return bad('One or more activation keys already exist in the system.', 409);
    }
  }

  if (a === 'keys/revoke') {
    if (!hasPerm(user, 'manage_inventory')) return bad('Inventory permission required.', 403);
    const keyRow = db.prepare('SELECT * FROM digital_keys WHERE id=?').get(Number(b.id));
    if (!keyRow) return bad('Key not found.', 404);
    if (keyRow.status === 'Sold') return bad('Cannot revoke a key already sold to a customer.');
    db.prepare("UPDATE digital_keys SET status='Revoked' WHERE id=?").run(keyRow.id);
    return ok({ ok: true });
  }

  // US-01: Manage employee accounts and permissions
  if (a === 'users/save') {
    if (user.role !== 'admin') return bad('Admin access required.', 403);
    if (!b.name?.trim()) return bad('Enter a name.');
    const role = ['admin', 'staff', 'customer'].includes(b.role) ? b.role : 'customer';
    const perms = Array.isArray(b.permissions) ? b.permissions.filter((p) => ALL_PERMS.includes(p)) : [];
    const permJson = JSON.stringify(role === 'admin' ? ALL_PERMS : role === 'staff' ? perms : []);

    if (b.id) {
      db.prepare('UPDATE users SET name=?,phone=?,role=?,permissions=?,active=? WHERE id=?')
        .run(b.name.trim(), b.phone || '', role, permJson, b.active === false ? 0 : 1, Number(b.id));
    } else {
      if (!/^\w{3,24}$/.test(b.username || '') || !/^\S+@\S+\.\S+$/.test(b.email || '') || (b.password || '').length < 8) {
        return bad('Provide a valid unique username/email, and password of at least 8 characters.');
      }
      try {
        db.prepare('INSERT INTO users(name,username,email,phone,password_hash,role,permissions) VALUES(?,?,?,?,?,?,?)')
          .run(b.name.trim(), b.username, b.email, b.phone || '', hashPass(b.password), role, permJson);
      } catch {
        return send(409, { error: 'Username or email already exists.' });
      }
    }
    return ok({ ok: true });
  }

  return bad('Unknown action.', 404);
}

server.listen(PORT, '0.0.0.0', () => console.log(`VaultKey Digital Games running on port ${PORT}`));
