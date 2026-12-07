const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const app = $('#app');

const STORAGE_KEY = 'gamehub_state_v1';

const DEFAULT_GAMES = [
  { id: 1, title: "Red Dead Redemption 2", price: 59.99, genre: "Action", platform: "PC", launcher: "Rockstar", rating: 4.9, stock: 24, salesCount: 142, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg", description: "Epic tale of honor and loyalty in America at the dawn of the modern age.", specs: { os: "Windows 10 64-bit", processor: "Intel i7-4770K / Ryzen 5 1500X", memory: "12 GB RAM" } },
  { id: 2, title: "Grand Theft Auto V", price: 29.99, genre: "Action", platform: "PC", launcher: "Rockstar", rating: 4.8, stock: 35, salesCount: 210, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg", description: "Explore Los Santos and Blaine County in the complete GTAV story and Online.", specs: { os: "Windows 10 64-bit", processor: "Intel i5-3470 / FX-8350", memory: "8 GB RAM" } },
  { id: 3, title: "Cyberpunk 2077", price: 59.99, genre: "RPG", platform: "PC", launcher: "GOG", rating: 4.7, stock: 19, salesCount: 165, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg", description: "Open-world action-adventure RPG set in the megalopolis of Night City.", specs: { os: "Windows 10 64-bit", processor: "Intel i7-12700 / Ryzen 7 7800X3D", memory: "16 GB RAM" } },
  { id: 4, title: "Elden Ring", price: 59.99, genre: "RPG", platform: "PC", launcher: "Steam", rating: 4.9, stock: 28, salesCount: 198, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg", description: "Dark fantasy action-RPG set in the Lands Between with vast exploration.", specs: { os: "Windows 10 / 11", processor: "Intel i7-8700K / Ryzen 5 3600X", memory: "16 GB RAM" } },
  { id: 5, title: "The Witcher 3: Wild Hunt", price: 39.99, genre: "RPG", platform: "Nintendo", launcher: "GOG", rating: 4.9, stock: 22, salesCount: 176, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg", description: "Become Geralt of Rivia, a monster slayer for hire across a war-torn continent.", specs: { os: "Windows 10 64-bit", processor: "Intel i7-8700K / Ryzen 5 3600", memory: "16 GB RAM" } },
  { id: 6, title: "Baldur's Gate 3", price: 59.99, genre: "RPG", platform: "PC", launcher: "Steam", rating: 5.0, stock: 31, salesCount: 188, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/header.jpg", description: "Party-based Dungeons & Dragons RPG where choices shape a sweeping tale.", specs: { os: "Windows 11 64-bit", processor: "Intel i7-8700K / Ryzen 5 3600", memory: "16 GB RAM" } },
  { id: 7, title: "God of War (2018)", price: 49.99, genre: "Action", platform: "PlayStation", launcher: "Steam", rating: 4.9, stock: 16, salesCount: 134, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1593500/header.jpg", description: "Kratos and Atreus embark on a brutal Norse journey across Midgar.", specs: { os: "Windows 10 64-bit", processor: "Intel i5-6600k / Ryzen 5 2400G", memory: "8 GB RAM" } },
  { id: 8, title: "God of War Ragnarök", price: 59.99, genre: "Action", platform: "PlayStation", launcher: "Steam", rating: 4.9, stock: 18, salesCount: 129, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2322010/header.jpg", description: "Journey across the Nine Realms as Fimbulwinter draws to a close.", specs: { os: "Windows 11 64-bit", processor: "Intel i5-8600 / Ryzen 5 3600", memory: "16 GB RAM" } },
  { id: 9, title: "Marvel's Spider-Man Remastered", price: 59.99, genre: "Action", platform: "PlayStation", launcher: "Steam", rating: 4.8, stock: 15, salesCount: 112, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1817070/header.jpg", description: "Swing through Marvel's New York as an experienced Peter Parker.", specs: { os: "Windows 10 64-bit", processor: "Intel i5-4670 / Ryzen 5 1600", memory: "16 GB RAM" } },
  { id: 10, title: "Marvel's Spider-Man 2", price: 59.99, genre: "Action", platform: "PlayStation", launcher: "Steam", rating: 4.8, stock: 14, salesCount: 105, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2651280/header.jpg", description: "Peter Parker and Miles Morales face Venom across an expanded New York.", specs: { os: "Windows 11 64-bit", processor: "Intel i5-8400 / Ryzen 5 3600", memory: "16 GB RAM" } },
  { id: 11, title: "Hogwarts Legacy", price: 59.99, genre: "RPG", platform: "Nintendo", launcher: "Steam", rating: 4.7, stock: 21, salesCount: 149, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/990080/header.jpg", description: "Immersive open-world action RPG set in the 1800s wizarding world.", specs: { os: "Windows 10 64-bit", processor: "Intel i7-8700 / Ryzen 5 3600", memory: "16 GB RAM" } },
  { id: 12, title: "Black Myth: Wukong", price: 59.99, genre: "Action", platform: "PC", launcher: "Steam", rating: 4.9, stock: 26, salesCount: 171, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2358720/header.jpg", description: "Action RPG rooted in Chinese mythology as the Destined One.", specs: { os: "Windows 10 64-bit", processor: "Intel i7-9700 / Ryzen 5 5500", memory: "16 GB RAM" } },
  { id: 13, title: "Horizon Zero Dawn", price: 49.99, genre: "RPG", platform: "PlayStation", launcher: "Steam", rating: 4.7, stock: 17, salesCount: 94, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1151640/header.jpg", description: "Aloy's legendary quest in a future Earth ruled by Machines.", specs: { os: "Windows 10 64-bit", processor: "Intel i7-4770K / Ryzen 5 1500X", memory: "16 GB RAM" } },
  { id: 14, title: "Horizon Forbidden West", price: 59.99, genre: "RPG", platform: "PlayStation", launcher: "Steam", rating: 4.8, stock: 15, salesCount: 89, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2420110/header.jpg", description: "Explore distant lands and battle awe-inspiring machines as Aloy.", specs: { os: "Windows 10 64-bit", processor: "Intel i5-8600 / Ryzen 5 3600", memory: "16 GB RAM" } },
  { id: 15, title: "The Last of Us Part I", price: 59.99, genre: "Action", platform: "PlayStation", launcher: "Steam", rating: 4.8, stock: 13, salesCount: 98, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1888930/header.jpg", description: "Emotional storytelling of Joel and Ellie in a ravaged civilization.", specs: { os: "Windows 10 64-bit", processor: "Ryzen 5 3600X / Intel i7-8700", memory: "16 GB RAM" } },
  { id: 16, title: "The Last of Us Part II Remastered", price: 49.99, genre: "Action", platform: "PlayStation", launcher: "Steam", rating: 4.8, stock: 12, salesCount: 84, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2531310/header.jpg", description: "Ellie and Joel settle in Jackson five years after their journey.", specs: { os: "Windows 11 64-bit", processor: "Intel i5-8600 / Ryzen 5 3600", memory: "16 GB RAM" } },
  { id: 17, title: "Resident Evil 4 (2023)", price: 39.99, genre: "Horror", platform: "PC", launcher: "Steam", rating: 4.9, stock: 20, salesCount: 137, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2050650/header.jpg", description: "Reimagined survival horror following Leon S. Kennedy's rescue mission.", specs: { os: "Windows 10 64-bit", processor: "Ryzen 5 3600 / Intel i7-8700", memory: "16 GB RAM" } },
  { id: 18, title: "Resident Evil 2 (2019)", price: 39.99, genre: "Horror", platform: "PC", launcher: "Steam", rating: 4.9, stock: 18, salesCount: 118, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/883710/header.jpg", description: "Deadly virus engulfs Raccoon City in classic survival horror.", specs: { os: "Windows 10 64-bit", processor: "Intel i7-3770 / FX-9590", memory: "8 GB RAM" } },
  { id: 19, title: "Resident Evil Village", price: 39.99, genre: "Horror", platform: "PC", launcher: "Steam", rating: 4.7, stock: 16, salesCount: 109, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1196590/header.jpg", description: "Survival horror set in a snow-covered European village.", specs: { os: "Windows 10 64-bit", processor: "Ryzen 5 3600 / Intel i7-8700", memory: "16 GB RAM" } },
  { id: 20, title: "Resident Evil Requiem", price: 69.99, genre: "Horror", platform: "PC", launcher: "Steam", rating: 4.8, stock: 14, salesCount: 72, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/3764200/header.jpg", description: "A chilling new chapter of survival horror in the Resident Evil universe.", specs: { os: "Windows 11 64-bit", processor: "Ryzen 7 5800X / Intel i7-12700", memory: "16 GB RAM" } },
  { id: 21, title: "Sekiro: Shadows Die Twice", price: 59.99, genre: "Action", platform: "PC", launcher: "Steam", rating: 4.9, stock: 19, salesCount: 141, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/814380/header.jpg", description: "Carve your own path to vengeance in 1500s Sengoku Japan.", specs: { os: "Windows 10 64-bit", processor: "Intel i5-2500K / Ryzen 5 1400", memory: "8 GB RAM" } },
  { id: 22, title: "Dark Souls III", price: 59.99, genre: "RPG", platform: "PC", launcher: "Steam", rating: 4.8, stock: 17, salesCount: 122, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/374320/header.jpg", description: "Journey into a universe filled with colossal enemies and dark ruins.", specs: { os: "Windows 10 64-bit", processor: "Intel i7-3770 / FX-8350", memory: "8 GB RAM" } },
  { id: 23, title: "Star Wars Jedi: Fallen Order", price: 39.99, genre: "Action", platform: "Xbox", launcher: "EA App", rating: 4.6, stock: 22, salesCount: 95, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1172380/header.jpg", description: "Galaxy-spanning Jedi adventure following Padawan Cal Kestis.", specs: { os: "Windows 10 64-bit", processor: "Ryzen 7 1700 / Intel i7-6700K", memory: "16 GB RAM" } },
  { id: 24, title: "Star Wars Battlefront II", price: 39.99, genre: "FPS", platform: "Xbox", launcher: "EA App", rating: 4.5, stock: 25, salesCount: 88, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1237950/header.jpg", description: "Master blaster, lightsaber, and Force across iconic Star Wars battles.", specs: { os: "Windows 10 64-bit", processor: "FX 8350 / Intel i7-6700", memory: "16 GB RAM" } },
  { id: 25, title: "Assassin's Creed Odyssey", price: 59.99, genre: "RPG", platform: "PC", launcher: "Ubisoft Connect", rating: 4.6, stock: 18, salesCount: 103, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/812140/header.jpg", description: "Forge your legend in Ancient Greece as a Spartan mercenary.", specs: { os: "Windows 10 64-bit", processor: "Ryzen 5 1400 / Intel i7-3770", memory: "8 GB RAM" } },
  { id: 26, title: "Assassin's Creed Valhalla", price: 59.99, genre: "RPG", platform: "Xbox", launcher: "Ubisoft Connect", rating: 4.5, stock: 19, salesCount: 97, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2208920/header.jpg", description: "Become Eivor, a Viking warrior raiding across England's Dark Ages.", specs: { os: "Windows 10 64-bit", processor: "Ryzen 5 1600 / Intel i7-6700", memory: "8 GB RAM" } },
  { id: 27, title: "Far Cry 5", price: 59.99, genre: "FPS", platform: "PC", launcher: "Ubisoft Connect", rating: 4.5, stock: 21, salesCount: 86, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/552520/header.jpg", description: "Stand against a fanatical doomsday cult in Hope County, Montana.", specs: { os: "Windows 10 64-bit", processor: "Intel i7-4770 / Ryzen 5 1600", memory: "8 GB RAM" } },
  { id: 28, title: "Watch Dogs: Legion", price: 59.99, genre: "Action", platform: "Xbox", launcher: "Ubisoft Connect", rating: 4.2, stock: 15, salesCount: 64, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2239550/header.jpg", description: "Recruit anyone in near-future London to build a cyber resistance.", specs: { os: "Windows 10 64-bit", processor: "Intel i7-4790 / Ryzen 5 1600", memory: "8 GB RAM" } },
  { id: 29, title: "Ghost Recon: Wildlands", price: 49.99, genre: "Strategy", platform: "PC", launcher: "Ubisoft Connect", rating: 4.6, stock: 17, salesCount: 79, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/460930/header.jpg", description: "Tactical 4-player co-op military shooter across vast open terrain.", specs: { os: "Windows 10 64-bit", processor: "Intel i7-3770 / FX-8350", memory: "8 GB RAM" } },
  { id: 30, title: "Doom Eternal", price: 39.99, genre: "FPS", platform: "Nintendo", launcher: "Steam", rating: 4.9, stock: 27, salesCount: 152, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/782330/header.jpg", description: "Become the Slayer and conquer demons across dimensions at blistering speed.", specs: { os: "Windows 10 64-bit", processor: "Intel i7-6700K / Ryzen 7 1800X", memory: "8 GB RAM" } },
  { id: 31, title: "Halo Infinite", price: 59.99, genre: "FPS", platform: "Xbox", launcher: "Steam", rating: 4.4, stock: 16, salesCount: 83, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1240440/header.jpg", description: "Explore Zeta Halo and confront the Banished as Master Chief.", specs: { os: "Windows 10 64-bit", processor: "Ryzen 7 3700X / Intel i7-9700K", memory: "16 GB RAM" } },
  { id: 32, title: "Halo: The Master Chief Collection", price: 39.99, genre: "FPS", platform: "Xbox", launcher: "Steam", rating: 4.8, stock: 24, salesCount: 131, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/976730/header.jpg", description: "Six classic Halo titles rebuilt for PC in one integrated collection.", specs: { os: "Windows 10 64-bit", processor: "Intel i5-3450 / FX-6350", memory: "8 GB RAM" } },
  { id: 33, title: "Call of Duty: Modern Warfare", price: 59.99, genre: "FPS", platform: "PC", launcher: "Steam", rating: 4.6, stock: 19, salesCount: 144, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2000950/header.jpg", description: "Visceral tactical campaign and intense competitive multiplayer.", specs: { os: "Windows 10 64-bit", processor: "Intel i5-2500K / Ryzen 5 1600X", memory: "12 GB RAM" } },
  { id: 34, title: "Call of Duty: Black Ops Cold War", price: 59.99, genre: "FPS", platform: "PC", launcher: "Steam", rating: 4.5, stock: 18, salesCount: 116, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1985810/header.jpg", description: "1980s Cold War covert operations, multiplayer, and Zombies.", specs: { os: "Windows 10 64-bit", processor: "Intel i5-2500K / Ryzen 5 1600X", memory: "12 GB RAM" } },
  { id: 35, title: "Battlefield 1", price: 39.99, genre: "FPS", platform: "PC", launcher: "EA App", rating: 4.8, stock: 23, salesCount: 121, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1238840/header.jpg", description: "Experience the dawn of all-out war across dynamic Great War battlefields.", specs: { os: "Windows 10 64-bit", processor: "Intel i7-4790 / FX 8350", memory: "16 GB RAM" } },
  { id: 36, title: "Battlefield V", price: 49.99, genre: "FPS", platform: "PC", launcher: "EA App", rating: 4.3, stock: 17, salesCount: 77, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1238810/header.jpg", description: "World War 2 combined arms warfare with destructible environments.", specs: { os: "Windows 10 64-bit", processor: "Intel i7-4790 / Ryzen 3 1300X", memory: "12 GB RAM" } },
  { id: 37, title: "Battlefield 6", price: 69.99, genre: "FPS", platform: "PC", launcher: "EA App", rating: 4.6, stock: 15, salesCount: 92, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2807960/header.jpg", description: "Next-gen large-scale squad-based tactical warfare.", specs: { os: "Windows 11 64-bit", processor: "Intel i7-10700 / Ryzen 7 3700X", memory: "16 GB RAM" } },
  { id: 38, title: "Monster Hunter: World", price: 29.99, genre: "Action", platform: "PC", launcher: "Steam", rating: 4.8, stock: 29, salesCount: 163, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/582010/header.jpg", description: "Battle gigantic monsters in living ecosystems with 14 weapon classes.", specs: { os: "Windows 10 64-bit", processor: "Intel i7-3770 / Ryzen 5 1500X", memory: "8 GB RAM" } },
  { id: 39, title: "Final Fantasy VII Remake", price: 69.99, genre: "RPG", platform: "PlayStation", launcher: "Steam", rating: 4.8, stock: 16, salesCount: 108, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1462040/header.jpg", description: "Cloud Strife descends on Midgar in this modern reimagining.", specs: { os: "Windows 10 64-bit", processor: "Intel i7-3770 / Ryzen 3 3100", memory: "12 GB RAM" } },
  { id: 40, title: "Final Fantasy XV", price: 34.99, genre: "RPG", platform: "PC", launcher: "Steam", rating: 4.5, stock: 21, salesCount: 87, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/637650/header.jpg", description: "Road-trip RPG with Crown Prince Noctis and his loyal companions.", specs: { os: "Windows 10 64-bit", processor: "Intel i7-3770 / FX-8350", memory: "16 GB RAM" } },
  { id: 41, title: "NieR: Automata", price: 39.99, genre: "Action", platform: "Nintendo", launcher: "Steam", rating: 4.9, stock: 20, salesCount: 136, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/524220/header.jpg", description: "Action-RPG following YoRHa androids 2B and 9S in a machine war.", specs: { os: "Windows 10 64-bit", processor: "Intel i5-4670 / A10-7850K", memory: "8 GB RAM" } },
  { id: 42, title: "Persona 5 Royal", price: 59.99, genre: "Strategy", platform: "Nintendo", launcher: "Steam", rating: 4.9, stock: 22, salesCount: 147, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1687950/header.jpg", description: "Join the Phantom Thieves of Hearts in Tokyo's stylish turn-based RPG.", specs: { os: "Windows 10 64-bit", processor: "Intel i7-4790 / Ryzen 5 1500X", memory: "8 GB RAM" } },
  { id: 43, title: "Persona 3 Reload", price: 69.99, genre: "Strategy", platform: "Xbox", launcher: "Steam", rating: 4.9, stock: 18, salesCount: 114, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2161700/header.jpg", description: "Awaken the power of Persona and explore the Dark Hour.", specs: { os: "Windows 10 64-bit", processor: "Intel i7-4790 / Ryzen 5 1400", memory: "8 GB RAM" } },
  { id: 44, title: "Street Fighter 6", price: 59.99, genre: "Fighting", platform: "PC", launcher: "Steam", rating: 4.8, stock: 20, salesCount: 126, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1364780/header.jpg", description: "Next evolution of fighting with World Tour and Battle Hub.", specs: { os: "Windows 11 64-bit", processor: "Intel i7-8700 / Ryzen 5 3600", memory: "16 GB RAM" } },
  { id: 45, title: "Tekken 8", price: 69.99, genre: "Fighting", platform: "PlayStation", launcher: "Steam", rating: 4.8, stock: 17, salesCount: 119, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1778820/header.jpg", description: "Fist Meets Fate with aggressive Heat System combat.", specs: { os: "Windows 10 64-bit", processor: "Intel i7-7700K / Ryzen 5 2600", memory: "16 GB RAM" } },
  { id: 46, title: "Mortal Kombat 1", price: 49.99, genre: "Fighting", platform: "Nintendo", launcher: "Steam", rating: 4.4, stock: 19, salesCount: 91, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1971870/header.jpg", description: "Reborn Mortal Kombat Universe with Kameo Fighters.", specs: { os: "Windows 10 64-bit", processor: "Intel i5-8400 / Ryzen 5 3600X", memory: "8 GB RAM" } },
  { id: 47, title: "Dying Light 2 Stay Human", price: 59.99, genre: "Horror", platform: "PC", launcher: "Steam", rating: 4.5, stock: 16, salesCount: 85, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/534380/header.jpg", description: "Parkour and brutal melee survival in a zombie-overrun city.", specs: { os: "Windows 10 64-bit", processor: "Intel i5-8600K / Ryzen 5 3600X", memory: "16 GB RAM" } },
  { id: 48, title: "Metro Exodus", price: 29.99, genre: "FPS", platform: "PC", launcher: "Steam", rating: 4.8, stock: 24, salesCount: 128, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/412020/header.jpg", description: "Continent-spanning survival journey across post-apocalyptic Russia.", specs: { os: "Windows 10 64-bit", processor: "Intel i7-4770K", memory: "8 GB RAM" } },
  { id: 49, title: "Control", price: 39.99, genre: "Action", platform: "PC", launcher: "Steam", rating: 4.7, stock: 22, salesCount: 104, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/870780/header.jpg", description: "Wield supernatural abilities as the Director of the Federal Bureau of Control.", specs: { os: "Windows 10 64-bit", processor: "Intel i5-7600K / Ryzen 5 1600X", memory: "16 GB RAM" } },
  { id: 50, title: "Borderlands 3", price: 59.99, genre: "FPS", platform: "PC", launcher: "Steam", rating: 4.6, stock: 21, salesCount: 111, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/397540/header.jpg", description: "Shooter-looter mayhem packing bazillions of guns across new worlds.", specs: { os: "Windows 10 64-bit", processor: "Ryzen 5 2600 / Intel i7-4770", memory: "16 GB RAM" } },
];

const DEFAULT_EMPLOYEES = [
  { id: 1, name: 'Rohit', email: 'rohit@gamehub.io', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Saurav', email: 'saurav@gamehub.io', role: 'Manager', status: 'Active' },
  { id: 3, name: 'Sumit', email: 'sumit@gamehub.io', role: 'Moderator', status: 'Active' },
  { id: 4, name: 'Maya Chen', email: 'maya@gamehub.io', role: 'Moderator', status: 'Inactive' },
];

const DEFAULT_ORDERS = [
  { id: 'ORD-4821', date: '2026-12-06 18:40', customer: 'Ashwani', method: 'eSewa', status: 'Completed', amount: 107.98, items: [{ gameId: 4, title: 'Elden Ring', launcher: 'Steam', price: 59.99, qty: 1 }, { gameId: 3, title: 'Cyberpunk 2077', launcher: 'GOG', price: 59.99, qty: 1 }], keys: [{ title: 'Elden Ring', launcher: 'Steam', code: 'ELDR-88A1-4F2C' }, { title: 'Cyberpunk 2077', launcher: 'GOG', code: 'CP77-9B31-7D1E' }] },
  { id: 'ORD-4820', date: '2026-12-06 15:12', customer: 'Ashwani', method: 'Khalti', status: 'Processing', amount: 53.99, items: [{ gameId: 6, title: "Baldur's Gate 3", launcher: 'Steam', price: 59.99, qty: 1 }], keys: [{ title: "Baldur's Gate 3", launcher: 'Steam', code: 'BG3K-41C9-2A8B' }] },
  { id: 'ORD-4819', date: '2026-12-05 20:05', customer: 'Alex Morgan', method: 'Card', status: 'Pending', amount: 26.99, items: [{ gameId: 2, title: 'Grand Theft Auto V', launcher: 'Rockstar', price: 29.99, qty: 1 }], keys: [] },
];

const DEFAULT_INVENTORY_LOGS = [
  { id: 1, type: 'restock', delta: '+500', label: 'Batch Restock · Direct Publisher Hub', time: 'Today, 2:15 PM' },
  { id: 2, type: 'sale', delta: '-200', label: 'Holiday Flash Bundle Allocation', time: 'Yesterday, 6:40 PM' },
  { id: 3, type: 'restock', delta: '+150', label: 'Nordic Keys · RPG & Strategy Pack', time: 'Dec 4, 11:20 AM' },
];

function loadState() {
  const ensureDiscounts = (games) => games.map((g) => ({
    ...g,
    discount: typeof g.discount === 'number' ? g.discount : Math.floor(Math.random() * 21),
  }));
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (raw && Array.isArray(raw.games) && raw.games.length === 50) {
      raw.games = ensureDiscounts(raw.games);
      return raw;
    }
  } catch {}
  return {
    role: 'Admin',
    games: ensureDiscounts(structuredClone(DEFAULT_GAMES)),
    employees: structuredClone(DEFAULT_EMPLOYEES),
    orders: structuredClone(DEFAULT_ORDERS),
    inventoryLogs: structuredClone(DEFAULT_INVENTORY_LOGS),
    soldKeysTotal: 200,
    cart: {},
    wishlist: [4, 6],
    notifications: [
      'Winter Sale is live! Random 0–20% discounts on all 50 AAA games.',
      'Order #ORD-4821 completed via eSewa.',
    ],
  };
}

const VALID_VIEWS = ['grid', 'list', 'compact'];
function getInitialViewMode() {
  if (typeof window === 'undefined') return 'grid';
  const param = new URLSearchParams(window.location.search).get('view');
  if (VALID_VIEWS.includes(param)) {
    localStorage.setItem('gamehub_view_mode', param);
    return param;
  }
  const saved = localStorage.getItem('gamehub_view_mode');
  return VALID_VIEWS.includes(saved) ? saved : 'grid';
}

function setViewMode(nextMode) {
  if (!VALID_VIEWS.includes(nextMode)) return;
  viewMode = nextMode;
  localStorage.setItem('gamehub_view_mode', nextMode);
  const url = new URL(window.location.href);
  url.searchParams.set('view', nextMode);
  history.replaceState(null, '', url.toString());
}

const VALID_SORTS = ['Most Popular', 'Least Popular', 'Biggest Discounts', 'Newest', 'Price: Low to High'];
function getInitialSortBy() {
  if (typeof window === 'undefined') return 'Most Popular';
  const param = new URLSearchParams(window.location.search).get('sort');
  if (VALID_SORTS.includes(param)) {
    localStorage.setItem('gamehub_sort_by', param);
    return param;
  }
  const saved = localStorage.getItem('gamehub_sort_by');
  return VALID_SORTS.includes(saved) ? saved : 'Most Popular';
}

function setSortBy(nextSort) {
  if (!VALID_SORTS.includes(nextSort)) return;
  sortBy = nextSort;
  localStorage.setItem('gamehub_sort_by', nextSort);
  const url = new URL(window.location.href);
  url.searchParams.set('sort', nextSort);
  history.replaceState(null, '', url.toString());
}

let state = loadState();
let view = 'storefront';
let viewMode = getInitialViewMode();
let searchQ = '';
let selectedGenres = [];
let selectedPlatforms = [];
let selectedTags = [];
let showAllTags = false;
let sortBy = getInitialSortBy();
let adminPlatFilter = 'All Games';
let orderStatusTab = 'All';
let orderMethodFilter = 'All';
let reportTimeframe = '30D';
let empSearch = '';
let payMethod = 'eSewa';
let lastOrder = null;
let showNotifs = false;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

const cash = (n) => '$' + Number(n || 0).toFixed(2);
const salePrice = (g) => Math.round(Number(g.price || 0) * (1 - Number(g.discount || 0) / 100) * 100) / 100;
const esc = (x = '') => String(x).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fallbackImg = (title) => `https://placehold.co/460x215/15192b/a78bfa?text=${encodeURIComponent(title || 'Game')}`;

function genKey(title = 'GAME') {
  const prefix = title.replace(/[^A-Za-z0-9]/g, '').slice(0, 4).toUpperCase().padEnd(4, 'X');
  const seg = () => Math.random().toString(16).slice(2, 6).toUpperCase().padEnd(4, 'A');
  return `${prefix}-${seg()}-${seg()}`;
}

function toast(msg, err = false) {
  const t = $('#toast');
  t.textContent = msg;
  t.className = 'toast show' + (err ? ' error' : '');
  clearTimeout(window.toastT);
  window.toastT = setTimeout(() => { t.className = 'toast'; }, 2800);
}

function cartCount() {
  return Object.values(state.cart).reduce((a, b) => a + Number(b || 0), 0);
}

function roleTabs() {
  if (state.role === 'Customer') return ['storefront', 'cart', 'orders', 'settings'];
  if (state.role === 'Moderator') return ['storefront', 'games', 'orders', 'settings'];
  if (state.role === 'Manager') return ['storefront', 'reports', 'games', 'inventory', 'orders', 'settings'];
  return ['storefront', 'reports', 'employees', 'games', 'inventory', 'orders', 'settings'];
}

const NAV_DEF = {
  storefront: ['fa-store', 'Storefront'],
  reports: ['fa-chart-line', 'Dashboard / Reports'],
  employees: ['fa-users-gear', 'Employees'],
  games: ['fa-gamepad', 'Games'],
  inventory: ['fa-boxes-stacked', 'Inventory'],
  orders: ['fa-receipt', 'Orders'],
  cart: ['fa-cart-shopping', 'Cart'],
  settings: ['fa-gear', 'Settings'],
};

function render() {
  const allowed = roleTabs();
  if (!allowed.includes(view) && !['cart', 'checkout', 'success'].includes(view)) {
    view = 'storefront';
  }
  const cCount = cartCount();

  app.innerHTML = `
    <div class="drawer-backdrop" id="drawer-backdrop"></div>
    <div class="app-shell">
      <aside class="sidebar" id="sidebar">
        <div class="brand" data-nav="storefront">
          <div class="mark"><i class="fa-solid fa-gamepad"></i></div>
          <div>
            <div class="brand-name">GameHub</div>
            <span class="brand-sub">Digital Key Store</span>
          </div>
        </div>

        <div class="role-box">
          <label for="role-switcher">Active Role</label>
          <select id="role-switcher" class="role-select">
            ${['Admin', 'Manager', 'Moderator', 'Customer'].map((r) => `<option value="${r}" ${state.role === r ? 'selected' : ''}>${r}</option>`).join('')}
          </select>
        </div>

        <div class="nav-label">Navigation</div>
        <nav class="side-nav">
          ${allowed.map((k) => {
            const [ic, label] = NAV_DEF[k];
            return `<button class="nav-item ${view === k ? 'active' : ''}" data-nav="${k}"><i class="fa-solid ${ic}"></i><span>${label}</span></button>`;
          }).join('')}
        </nav>

        <div class="side-footer">
          <div><i class="fa-solid fa-circle-check" style="color:var(--emerald)"></i> 50 AAA Games Loaded</div>
          <div style="margin-top:4px">${state.orders.length} Orders · ${state.games.reduce((a, g) => a + g.stock, 0)} Keys Ready</div>
        </div>
      </aside>

      <div class="main-wrap">
        <header class="topbar">
          <div class="top-left">
            <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Menu"><i class="fa-solid fa-bars"></i></button>
            <div class="top-search">
              <i class="fa-solid fa-magnifying-glass"></i>
              <input type="search" id="top-search" placeholder="Search games, genres, or launchers…" value="${esc(searchQ)}">
            </div>
          </div>

          <div class="top-right">
            <button type="button" class="icon-btn" data-nav="cart" title="Shopping Cart" aria-label="Cart">
              <i class="fa-solid fa-cart-shopping"></i>
              <span class="badge-count" id="cart-badge" style="display:${cCount ? 'grid' : 'none'}">${cCount}</span>
            </button>
            <button type="button" class="icon-btn" id="notif-btn" title="Notifications" aria-label="Notifications">
              <i class="fa-solid fa-bell"></i>
              <span class="badge-count" style="background:var(--amber);color:#0b0d17">${state.notifications.length}</span>
            </button>
            <button type="button" class="avatar-btn" data-nav="settings">
              <span class="avatar">${esc(state.role[0])}</span>
              <span>${esc(state.role)}</span>
            </button>

            ${showNotifs ? `
              <div class="notif-pop">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
                  <b>Notifications</b>
                  <button type="button" class="btn btn-sm" id="clear-notifs">Clear</button>
                </div>
                ${state.notifications.length ? state.notifications.slice(0, 5).map((n) => `<div style="font-size:12.5px;color:var(--muted);padding:7px 0;border-bottom:1px solid var(--line)">${esc(n)}</div>`).join('') : '<div class="muted" style="font-size:12.5px">All caught up.</div>'}
              </div>
            ` : ''}
          </div>
        </header>

        <main class="view-container" id="view-root">
          ${renderView()}
        </main>
      </div>
    </div>
  `;

  wire();
}

function renderView() {
  if (view === 'storefront') return viewStorefront();
  if (view === 'cart') return viewCart();
  if (view === 'checkout') return viewCheckout();
  if (view === 'success') return viewSuccess();
  if (view === 'employees') return viewEmployees();
  if (view === 'games') return viewManageGames();
  if (view === 'inventory') return viewInventory();
  if (view === 'orders') return viewOrders();
  if (view === 'reports') return viewReports();
  if (view === 'settings') return viewSettings();
  return viewStorefront();
}

/* ---------------- Screen 1: Storefront ---------------- */
let _tagCacheKey = '';
let _tagCacheVal = [];
let _filterCacheKey = '';
let _filterCacheVal = [];

function normalizeTag(raw) {
  return String(raw || '').trim().replace(/\s+/g, ' ');
}

function getGameTags(g) {
  const raw = [g.genre, g.platform, g.launcher];
  if (g.discount > 0) raw.push('Winter Sale');
  if (g.discount >= 15) raw.push('Hot Deal');
  if (g.rating >= 4.9) raw.push('Top Rated');
  const seen = new Map();
  for (const t of raw) {
    const clean = normalizeTag(t);
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (!seen.has(key)) seen.set(key, clean);
  }
  return [...seen.values()];
}

function getPopularTags(games) {
  const key = games.map((g) => `${g.id}:${g.genre}:${g.platform}:${g.launcher}:${g.discount}:${g.rating}`).join('|');
  if (key === _tagCacheKey) return _tagCacheVal;
  const counts = new Map();
  const labels = new Map();
  for (const g of games) {
    for (const tag of getGameTags(g)) {
      const k = tag.toLowerCase();
      counts.set(k, (counts.get(k) || 0) + 1);
      if (!labels.has(k)) labels.set(k, tag);
    }
  }
  _tagCacheVal = [...counts.entries()]
    .map(([k, count]) => ({ name: labels.get(k), count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  _tagCacheKey = key;
  return _tagCacheVal;
}

function filteredGames() {
  const key = JSON.stringify([state.games.length, searchQ, selectedGenres, selectedPlatforms, selectedTags, sortBy]);
  if (key === _filterCacheKey) return _filterCacheVal;
  const q = searchQ.trim().toLowerCase();
  const selectedLower = selectedTags.map((t) => t.toLowerCase());
  let list = state.games.filter((g) => {
    const mQ = !q || `${g.title} ${g.genre} ${g.platform} ${g.launcher}`.toLowerCase().includes(q);
    const mG = !selectedGenres.length || selectedGenres.includes(g.genre);
    const mP = !selectedPlatforms.length || selectedPlatforms.includes(g.platform);
    const gTagsLower = getGameTags(g).map((t) => t.toLowerCase());
    const mT = !selectedLower.length || selectedLower.every((t) => gTagsLower.includes(t));
    return mQ && mG && mP && mT;
  });
  if (sortBy === 'Most Popular') list = [...list].sort((a, b) => b.salesCount - a.salesCount || a.title.localeCompare(b.title));
  else if (sortBy === 'Least Popular') list = [...list].sort((a, b) => a.salesCount - b.salesCount || a.title.localeCompare(b.title));
  else if (sortBy === 'Biggest Discounts') list = [...list].sort((a, b) => (b.discount || 0) - (a.discount || 0));
  else if (sortBy === 'Newest') list = [...list].sort((a, b) => b.id - a.id);
  else if (sortBy === 'Price: Low to High') list = [...list].sort((a, b) => salePrice(a) - salePrice(b));
  _filterCacheKey = key;
  _filterCacheVal = list;
  return list;
}

function winterCountdownText() {
  const target = new Date('2026-12-31T23:59:59').getTime();
  const diff = Math.max(0, target - Date.now());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff / 3600000) % 24);
  const m = Math.floor((diff / 60000) % 60);
  const s = Math.floor((diff / 1000) % 60);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d}d ${pad(h)}h ${pad(m)}m ${pad(s)}s`;
}

function viewStorefront() {
  const genres = ['Action', 'RPG', 'FPS', 'Horror', 'Fighting', 'Strategy'];
  const platforms = ['PC', 'PlayStation', 'Xbox', 'Nintendo'];
  const list = filteredGames();

  return `
    <div class="winter-banner">
      <div>
        <h2 class="winter-title"><i class="fa-solid fa-snowflake"></i> Winter Sale · Up to 20% Off</h2>
        <p class="winter-sub">Every game features a live Winter Sale discount (0%–20%) applied automatically at checkout.</p>
      </div>
      <div class="winter-timer">
        <i class="fa-regular fa-clock" style="color:#7dd3fc"></i>
        <span>Ends in <b id="winter-countdown">${winterCountdownText()}</b></span>
      </div>
    </div>

    <div class="view-head">
      <div>
        <h1>Storefront</h1>
        <p class="view-sub">Browse 50 verified AAA digital game keys with instant delivery.</p>
      </div>
      <div class="pills-row" role="group" aria-label="Sort games">
        ${VALID_SORTS.map((s) => `<button type="button" class="sort-pill ${sortBy === s ? 'active' : ''}" data-sort="${s}" aria-pressed="${sortBy === s}">${s}</button>`).join('')}
      </div>
    </div>

    <div class="store-layout">
      <aside class="filter-panel">
        <div class="filter-group">
          <div class="filter-title">Category</div>
          ${genres.map((g) => `
            <label class="check-row">
              <input type="checkbox" data-filter-genre="${g}" ${selectedGenres.includes(g) ? 'checked' : ''}>
              <span>${g}</span>
            </label>
          `).join('')}
        </div>
        <div class="filter-group">
          <div class="filter-title">Platform</div>
          ${platforms.map((p) => `
            <label class="check-row">
              <input type="checkbox" data-filter-plat="${p}" ${selectedPlatforms.includes(p) ? 'checked' : ''}>
              <span>${p}</span>
            </label>
          `).join('')}
        </div>
        ${(selectedGenres.length || selectedPlatforms.length || selectedTags.length || searchQ) ? `<button type="button" class="btn btn-sm" style="width:100%" id="reset-filters">Reset Filters</button>` : ''}
      </aside>

      <div>
        ${(() => {
          const allTags = getPopularTags(state.games);
          const top10 = allTags.slice(0, 10);
          const extraSelected = allTags.slice(10).filter((t) => selectedTags.includes(t.name));
          const visibleTags = showAllTags ? allTags : [...top10, ...extraSelected];
          return `
            <div class="tag-filter-bar" role="group" aria-label="Filter by popular tags">
              <button type="button" class="tag-chip ${selectedTags.length === 0 ? 'active' : ''}" data-tag="__ALL__" aria-pressed="${selectedTags.length === 0}">
                All <span class="tag-count">· ${state.games.length}</span>
              </button>
              ${visibleTags.map((t) => {
                const active = selectedTags.includes(t.name);
                return `
                  <button type="button" class="tag-chip ${active ? 'active' : ''}" data-tag="${esc(t.name)}" aria-pressed="${active}">
                    ${esc(t.name)} <span class="tag-count">· ${t.count}</span>
                  </button>
                `;
              }).join('')}
              ${allTags.length > 10 ? `
                <button type="button" class="tag-more-btn" id="toggle-tags-more" aria-expanded="${showAllTags}">
                  ${showAllTags ? 'Show less' : `Show all (${allTags.length})`}
                </button>
              ` : ''}
            </div>
          `;
        })()}

        <div class="sort-bar">
          <span style="font-size:13px;color:var(--muted)">Showing <b style="color:var(--text)">${list.length}</b> of ${state.games.length} games</span>
          <div class="view-switcher" role="group" aria-label="View layout switcher">
            <button type="button" class="view-btn ${viewMode === 'grid' ? 'active' : ''}" data-view-mode="grid" title="Grid View" aria-label="Grid View" aria-pressed="${viewMode === 'grid'}">
              <i class="fa-solid fa-grip"></i>
            </button>
            <button type="button" class="view-btn ${viewMode === 'list' ? 'active' : ''}" data-view-mode="list" title="List View" aria-label="List View" aria-pressed="${viewMode === 'list'}">
              <i class="fa-solid fa-list"></i>
            </button>
            <button type="button" class="view-btn ${viewMode === 'compact' ? 'active' : ''}" data-view-mode="compact" title="Compact View" aria-label="Compact View" aria-pressed="${viewMode === 'compact'}">
              <i class="fa-solid fa-bars"></i>
            </button>
          </div>
        </div>

        ${renderStoreGames(list)}
      </div>
    </div>
  `;
}

function renderStoreGames(list) {
  if (!list.length) {
    return `
      <div class="panel" style="text-align:center;color:var(--muted);padding:42px">
        <div style="font-size:15px;margin-bottom:10px">No games match the selected tags or filters.</div>
        <button type="button" class="btn btn-primary btn-sm" id="clear-empty-filters">Clear All Filters</button>
      </div>
    `;
  }

  if (viewMode === 'compact') {
    return `
      <div class="game-compact">
        ${list.map((g) => {
          const finalP = salePrice(g);
          return `
            <div class="compact-row">
              <div class="compact-left">
                <span class="compact-title" title="${esc(g.title)}">${esc(g.title)}</span>
                <div class="compact-tags">
                  <span class="pill purple">${esc(g.genre)}</span>
                  <span class="pill neutral">${esc(g.launcher)}</span>
                  ${g.discount > 0 ? `<span class="pill ok">-${g.discount}%</span>` : ''}
                </div>
              </div>
              <div class="compact-right">
                <div>
                  ${g.discount > 0 ? `<s class="price-old">${cash(g.price)}</s>` : ''}
                  <span class="price-val">${cash(finalP)}</span>
                </div>
                <div style="display:flex;gap:6px">
                  <button type="button" class="btn btn-sm" data-detail="${g.id}">Details</button>
                  <button type="button" class="btn btn-primary btn-sm" data-add="${g.id}" ${g.stock < 1 ? 'disabled' : ''}>
                    <i class="fa-solid fa-cart-plus"></i> Add
                  </button>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  if (viewMode === 'list') {
    return `
      <div class="game-list">
        ${list.map((g) => {
          const wished = state.wishlist.includes(g.id);
          const finalP = salePrice(g);
          return `
            <article class="game-card list-card">
              <div class="cover-box">
                <img class="cover-img" src="${esc(g.image)}" alt="${esc(g.title)}" loading="lazy" onerror="this.src='${fallbackImg(g.title)}'">
                ${g.discount > 0 ? `<span class="winter-badge">❄ -${g.discount}%</span>` : ''}
                <button type="button" class="wish-btn ${wished ? 'wished' : ''}" data-wish="${g.id}" aria-label="Toggle wishlist">
                  <i class="${wished ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                </button>
              </div>
              <div class="card-body">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
                  <h3 class="card-title">${esc(g.title)}</h3>
                  <span style="color:var(--amber);font-weight:700;font-size:13px">★ ${g.rating}</span>
                </div>
                <p class="list-desc">${esc(g.description)}</p>
                <div class="pills-row" style="margin:4px 0">
                  <span class="pill purple">${esc(g.genre)}</span>
                  <span class="pill neutral">${esc(g.platform)} · ${esc(g.launcher)}</span>
                  <span class="pill neutral">${g.salesCount} sold</span>
                  <span class="pill ${g.stock > 0 ? 'ok' : 'bad'}">${g.stock > 0 ? `${g.stock} keys` : 'Out'}</span>
                </div>
                <div class="card-actions">
                  <div>
                    ${g.discount > 0 ? `<s class="price-old">${cash(g.price)}</s>` : ''}
                    <span class="price-val">${cash(finalP)}</span>
                  </div>
                  <div style="display:flex;gap:6px">
                    <button type="button" class="btn btn-sm" data-detail="${g.id}">Details</button>
                    <button type="button" class="btn btn-primary btn-sm" data-add="${g.id}" ${g.stock < 1 ? 'disabled' : ''}>
                      <i class="fa-solid fa-cart-plus"></i> Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  return `
    <div class="game-grid">
      ${list.map((g) => {
        const wished = state.wishlist.includes(g.id);
        const finalP = salePrice(g);
        return `
          <article class="game-card">
            <div class="cover-box">
              <img class="cover-img" src="${esc(g.image)}" alt="${esc(g.title)}" loading="lazy" onerror="this.src='${fallbackImg(g.title)}'">
              ${g.discount > 0 ? `<span class="winter-badge">❄ -${g.discount}%</span>` : ''}
              <button type="button" class="wish-btn ${wished ? 'wished' : ''}" data-wish="${g.id}" aria-label="Toggle wishlist">
                <i class="${wished ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
              </button>
              <span class="plat-float">${esc(g.platform)} · ${esc(g.launcher)}</span>
            </div>
            <div class="card-body">
              <h3 class="card-title" title="${esc(g.title)}">${esc(g.title)}</h3>
              <p class="grid-desc">${esc(g.description)}</p>
              <div class="card-meta">
                <span>${esc(g.genre)} · ★ ${g.rating} · ${g.salesCount} sold</span>
                <span>${g.stock > 0 ? `<span style="color:var(--emerald)">${g.stock} keys</span>` : `<span style="color:var(--red)">Out</span>`}</span>
              </div>
              <div class="card-actions">
                <div>
                  ${g.discount > 0 ? `<s class="price-old">${cash(g.price)}</s>` : ''}
                  <span class="price-val">${cash(finalP)}</span>
                </div>
                <div style="display:flex;gap:6px">
                  <button type="button" class="btn btn-sm" data-detail="${g.id}">Details</button>
                  <button type="button" class="btn btn-primary btn-sm" data-add="${g.id}" ${g.stock < 1 ? 'disabled' : ''}>
                    <i class="fa-solid fa-cart-plus"></i> Add
                  </button>
                </div>
              </div>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;
}

/* ---------------- Screen 3: Cart & Order Summary ---------------- */
function viewCart() {
  const items = Object.entries(state.cart)
    .map(([id, qty]) => ({ game: state.games.find((g) => g.id === Number(id)), qty: Number(qty) }))
    .filter((x) => x.game && x.qty > 0);
  const subtotal = items.reduce((s, x) => s + x.game.price * x.qty, 0);
  const total = Math.round(items.reduce((s, x) => s + salePrice(x.game) * x.qty, 0) * 100) / 100;
  const discount = Math.max(0, Math.round((subtotal - total) * 100) / 100);

  return `
    <div class="view-head">
      <div>
        <h1>Shopping Cart</h1>
        <p class="view-sub">Review your selected digital games before checkout.</p>
      </div>
      <div style="display:flex;gap:8px">
        <button type="button" class="btn" data-nav="storefront"><i class="fa-solid fa-arrow-left"></i> Continue Shopping</button>
        ${items.length ? `<button type="button" class="btn btn-danger" id="clear-cart">Clear Cart</button>` : ''}
      </div>
    </div>

    <div class="split-main">
      <div class="panel">
        ${items.length ? items.map(({ game, qty }) => `
          <div class="cart-item">
            <div style="display:flex;align-items:center;gap:14px;min-width:0">
              <img class="cart-thumb" src="${esc(game.image)}" alt="${esc(game.title)}" onerror="this.src='${fallbackImg(game.title)}'">
              <div style="min-width:0">
                <b style="display:block;font-size:15px">${esc(game.title)}</b>
                <span class="muted" style="font-size:12.5px">${esc(game.launcher)} · ${game.discount > 0 ? `<s class="price-old">${cash(game.price)}</s>` : ''}<span class="mono">${cash(salePrice(game))}</span></span>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:12px">
              <div class="stepper">
                <button type="button" data-step="-1" data-id="${game.id}">−</button>
                <span>${qty}</span>
                <button type="button" data-step="1" data-id="${game.id}">+</button>
              </div>
              <span class="price-val" style="min-width:70px;text-align:right">${cash(salePrice(game) * qty)}</span>
              <button type="button" class="btn btn-danger btn-sm" data-rm="${game.id}" aria-label="Remove"><i class="fa-solid fa-trash"></i></button>
            </div>
          </div>
        `).join('') : `<div style="text-align:center;padding:36px;color:var(--muted)">Your cart is empty. Browse the Storefront to add games.</div>`}
      </div>

      <div class="panel">
        <h2 style="margin:0 0 14px">Order Summary</h2>
        <div class="summary-row"><span>Subtotal</span><span class="mono">${cash(subtotal)}</span></div>
        <div class="summary-row"><span>Winter Sale Savings</span><span class="mono" style="color:var(--emerald)">-${cash(discount)}</span></div>
        <div class="summary-total"><span>Total</span><span class="mono" style="color:var(--emerald)">${cash(total)}</span></div>
        <button type="button" class="btn btn-primary" style="width:100%;margin-top:8px" data-nav="checkout" ${!items.length ? 'disabled' : ''}>
          Proceed to Checkout <i class="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </div>
  `;
}

/* ---------------- Screen 4: Payment with eSewa / Khalti / Card ---------------- */
function qrSvg(color = '#0f172a') {
  const cells = [
    1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1,
    1,0,0,0,0,0,1,0,0,1,1,0,0,0,0,0,1,
    1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1,
    1,0,1,1,1,0,1,0,1,1,1,0,1,1,1,0,1,
    1,0,1,1,1,0,1,0,0,1,1,0,1,1,1,0,1,
    1,0,0,0,0,0,1,0,1,0,1,0,0,0,0,0,1,
    1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1,
    0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,
    1,0,1,1,0,1,1,1,0,1,1,0,1,0,1,1,0,
    0,1,0,1,1,0,0,1,1,0,0,1,0,1,1,0,1,
    1,1,1,1,1,1,1,0,1,1,0,1,1,0,1,0,1,
    1,0,0,0,0,0,1,0,0,1,1,0,0,1,0,1,0,
    1,0,1,1,1,0,1,0,1,0,1,1,1,0,1,1,1,
    1,0,1,1,1,0,1,0,1,1,0,0,1,1,0,0,1,
    1,0,1,1,1,0,1,0,0,1,1,1,0,0,1,0,0,
    1,0,0,0,0,0,1,0,1,0,0,1,1,0,1,1,1,
    1,1,1,1,1,1,1,0,1,1,1,0,1,0,0,1,1,
  ];
  let rects = '';
  for (let i = 0; i < cells.length; i++) {
    if (cells[i]) {
      const x = (i % 17) * 9;
      const y = Math.floor(i / 17) * 9;
      rects += `<rect x="${x}" y="${y}" width="8" height="8" rx="1" fill="${color}"/>`;
    }
  }
  return `<svg width="153" height="153" viewBox="0 0 153 153" xmlns="http://www.w3.org/2000/svg">${rects}</svg>`;
}

function viewCheckout() {
  const items = Object.entries(state.cart)
    .map(([id, qty]) => ({ game: state.games.find((g) => g.id === Number(id)), qty: Number(qty) }))
    .filter((x) => x.game && x.qty > 0);
  if (!items.length) return viewCart();

  const total = Math.round(items.reduce((s, x) => s + salePrice(x.game) * x.qty, 0) * 100) / 100;

  return `
    <div class="view-head">
      <div>
        <h1>Checkout</h1>
        <p class="view-sub">Total payable: <b class="mono" style="color:var(--emerald)">${cash(total)}</b></p>
      </div>
      <button type="button" class="btn" data-nav="cart"><i class="fa-solid fa-arrow-left"></i> Back to Cart</button>
    </div>

    <div class="split-main">
      <div class="panel">
        <h2 style="margin:0 0 14px">Payment Method</h2>
        <label class="pay-radio">
          <div style="display:flex;align-items:center;gap:10px">
            <input type="radio" name="paymethod" value="eSewa" ${payMethod === 'eSewa' ? 'checked' : ''}>
            <div><b>eSewa</b><div class="muted" style="font-size:12px">Instant QR wallet payment</div></div>
          </div>
          <span class="pill ok">eSewa</span>
        </label>

        <label class="pay-radio">
          <div style="display:flex;align-items:center;gap:10px">
            <input type="radio" name="paymethod" value="Khalti" ${payMethod === 'Khalti' ? 'checked' : ''}>
            <div><b>Khalti</b><div class="muted" style="font-size:12px">Scan &amp; pay via Khalti app</div></div>
          </div>
          <span class="pill purple">Khalti</span>
        </label>

        <label class="pay-radio">
          <div style="display:flex;align-items:center;gap:10px">
            <input type="radio" name="paymethod" value="Card" ${payMethod === 'Card' ? 'checked' : ''}>
            <div><b>Card Payment</b><div class="muted" style="font-size:12px">Visa, Mastercard, or RuPay</div></div>
          </div>
          <span class="pill neutral">Card</span>
        </label>
      </div>

      <div>
        ${payMethod === 'eSewa' ? `
          <div class="qr-card">
            <div class="qr-head esewa">eSewa — Pay with eSewa</div>
            <div class="qr-box">${qrSvg('#0f172a')}</div>
            <p style="margin:0 0 14px;color:#475569;font-size:13px">Scan the QR code to complete payment of <b class="mono">${cash(total)}</b></p>
            <button type="button" class="btn btn-success" style="width:100%" id="confirm-pay">Confirm eSewa Payment</button>
          </div>
        ` : payMethod === 'Khalti' ? `
          <div class="qr-card">
            <div class="qr-head khalti">Khalti — Pay with Khalti</div>
            <div class="qr-box">${qrSvg('#2e1065')}</div>
            <p style="margin:0 0 14px;color:#475569;font-size:13px">Scan the QR code to complete payment of <b class="mono">${cash(total)}</b></p>
            <button type="button" class="btn btn-primary" style="width:100%" id="confirm-pay">Confirm Khalti Payment</button>
          </div>
        ` : `
          <form class="panel" id="card-pay-form">
            <h2 style="margin:0 0 14px">Card Details</h2>
            <div class="field"><label>Card Number</label><input required placeholder="4532 •••• •••• 8891" maxlength="19"></div>
            <div class="formgrid">
              <div class="field"><label>Expiry</label><input required placeholder="12/28" maxlength="5"></div>
              <div class="field"><label>CVV</label><input required placeholder="421" maxlength="4" type="password"></div>
            </div>
            <button class="btn btn-primary" style="width:100%">Pay Now · ${cash(total)}</button>
          </form>
        `}
      </div>
    </div>
  `;
}

/* ---------------- Screen 5: Receive Activation Keys ---------------- */
function viewSuccess() {
  const o = lastOrder || state.orders[0];
  if (!o) return viewStorefront();
  return `
    <div class="split-main">
      <div class="success-banner">
        <div class="success-check"><i class="fa-solid fa-check"></i></div>
        <h1 style="margin:0 0 8px">Payment Successful!</h1>
        <p style="color:#cbd5e1;margin:0 0 20px">Your order <b>#${esc(o.id)}</b> has been confirmed via <b>${esc(o.method)}</b>.</p>
        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap">
          <button type="button" class="btn btn-primary" data-nav="orders"><i class="fa-solid fa-receipt"></i> View Order Details</button>
          <button type="button" class="btn" data-nav="storefront">Back to Storefront</button>
        </div>
      </div>

      <div class="panel">
        <h2 style="margin:0 0 14px"><i class="fa-solid fa-key" style="color:var(--indigo)"></i> Your Keys</h2>
        ${o.keys.map((k) => `
          <div class="key-item">
            <div>
              <b style="display:block;font-size:14px">${esc(k.title)}</b>
              <span class="muted" style="font-size:12px">${esc(k.launcher)} Key</span>
              <div style="margin-top:6px"><span class="key-code">${esc(k.code)}</span></div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-copy="${esc(k.code)}">
              <i class="fa-regular fa-copy"></i> Copy
            </button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

/* ---------------- Screen 6: Employees Management ---------------- */
function viewEmployees() {
  const q = empSearch.trim().toLowerCase();
  const list = state.employees.filter((e) => !q || `${e.name} ${e.email} ${e.role}`.toLowerCase().includes(q));
  return `
    <div class="view-head">
      <div>
        <h1>Employees Management</h1>
        <p class="view-sub">Control staff roles and system access across GameHub.</p>
      </div>
      <button type="button" class="btn btn-primary" id="add-emp-btn"><i class="fa-solid fa-plus"></i> Add Employee</button>
    </div>

    <div class="panel">
      <div style="margin-bottom:16px;max-width:340px">
        <input type="search" id="emp-search" class="role-select" placeholder="Search employees…" value="${esc(empSearch)}">
      </div>
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Employee</th><th>Role</th><th>Status</th><th style="text-align:right">Actions</th></tr></thead>
          <tbody>
            ${list.map((e) => `
              <tr>
                <td>
                  <div style="display:flex;align-items:center;gap:10px">
                    <span class="avatar">${esc(e.name[0])}</span>
                    <div><b>${esc(e.name)}</b><div class="muted" style="font-size:12px">${esc(e.email)}</div></div>
                  </div>
                </td>
                <td><span class="pill purple">${esc(e.role)}</span></td>
                <td><span class="pill ${e.status === 'Active' ? 'ok' : 'bad'}">${esc(e.status)}</span></td>
                <td style="text-align:right">
                  <button type="button" class="btn btn-sm" data-toggle-emp="${e.id}">${e.status === 'Active' ? 'Deactivate' : 'Activate'}</button>
                  <button type="button" class="btn btn-danger btn-sm" data-del-emp="${e.id}"><i class="fa-solid fa-trash"></i></button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

/* ---------------- Screen 7: Manage Games & Categories ---------------- */
function viewManageGames() {
  const plats = ['All Games', 'PC', 'PlayStation', 'Xbox', 'Nintendo'];
  const list = state.games.filter((g) => adminPlatFilter === 'All Games' || g.platform === adminPlatFilter);
  return `
    <div class="view-head">
      <div>
        <h1>Manage Games &amp; Categories</h1>
        <p class="view-sub">${list.length} titles displayed in the catalog.</p>
      </div>
      <button type="button" class="btn btn-primary" id="add-game-btn"><i class="fa-solid fa-plus"></i> Add Game</button>
    </div>

    <div class="pills-row" style="margin-bottom:20px">
      ${plats.map((p) => `<button type="button" class="sort-pill ${adminPlatFilter === p ? 'active' : ''}" data-admin-plat="${p}">${p}</button>`).join('')}
    </div>

    <div class="game-grid">
      ${list.map((g) => `
        <article class="game-card">
          <div class="cover-box">
            <img class="cover-img" src="${esc(g.image)}" alt="${esc(g.title)}" loading="lazy" onerror="this.src='${fallbackImg(g.title)}'">
            <span class="plat-float">${esc(g.platform)} · ${esc(g.launcher)}</span>
          </div>
          <div class="card-body">
            <h3 class="card-title">${esc(g.title)}</h3>
            <div class="card-meta"><span>${esc(g.genre)}</span><span class="mono">${cash(g.price)} · ${g.stock} keys</span></div>
            <div class="card-actions">
              <button type="button" class="btn btn-sm" data-edit-game="${g.id}"><i class="fa-solid fa-pen"></i> Edit</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-game="${g.id}"><i class="fa-solid fa-trash"></i> Delete</button>
            </div>
          </div>
        </article>
      `).join('')}
    </div>
  `;
}

/* ---------------- Screen 8: Suppliers & Inventory ---------------- */
function viewInventory() {
  const available = state.games.reduce((s, g) => s + g.stock, 0);
  const sold = state.soldKeysTotal;
  const total = available + sold;

  return `
    <div class="view-head">
      <div>
        <h1>Suppliers &amp; Inventory</h1>
        <p class="view-sub">Monitor digital key stock levels and restock batches.</p>
      </div>
      <button type="button" class="btn btn-primary" id="restock-btn"><i class="fa-solid fa-plus"></i> Restock Keys</button>
    </div>

    <div class="kpi-3">
      <div class="kpi-card">
        <div><div class="muted" style="font-size:12px">Total Keys</div><div class="metric-val" style="font-size:28px">${total}</div></div>
        <div class="kpi-icon purple"><i class="fa-solid fa-key"></i></div>
      </div>
      <div class="kpi-card">
        <div><div class="muted" style="font-size:12px">Available</div><div class="metric-val" style="font-size:28px;color:var(--emerald)">${available}</div></div>
        <div class="kpi-icon emerald"><i class="fa-solid fa-box-open"></i></div>
      </div>
      <div class="kpi-card">
        <div><div class="muted" style="font-size:12px">Sold</div><div class="metric-val" style="font-size:28px;color:var(--amber)">${sold}</div></div>
        <div class="kpi-icon amber"><i class="fa-solid fa-cart-check"></i></div>
      </div>
    </div>

    <div class="panel">
      <h2 style="margin:0 0 14px">Recent Activity</h2>
      ${state.inventoryLogs.map((l) => `
        <div class="cart-item">
          <div style="display:flex;align-items:center;gap:12px">
            <span class="pill ${l.type === 'restock' ? 'ok' : 'warn'} mono">${esc(l.delta)}</span>
            <b>${esc(l.label)}</b>
          </div>
          <span class="muted" style="font-size:12.5px">${esc(l.time)}</span>
        </div>
      `).join('')}
    </div>
  `;
}

/* ---------------- Screen 9: Orders & Payments ---------------- */
function viewOrders() {
  const list = state.orders.filter((o) => (orderStatusTab === 'All' || o.status === orderStatusTab)
    && (orderMethodFilter === 'All' || o.method === orderMethodFilter));

  return `
    <div class="view-head">
      <div>
        <h1>Orders &amp; Payments</h1>
        <p class="view-sub">Track customer purchases, payment methods, and delivered keys.</p>
      </div>
      <select class="role-select" style="width:auto" id="order-method-filter">
        ${['All', 'eSewa', 'Khalti', 'Card'].map((m) => `<option value="${m}" ${orderMethodFilter === m ? 'selected' : ''}>Method: ${m}</option>`).join('')}
      </select>
    </div>

    <div class="pills-row" style="margin-bottom:18px">
      ${['All', 'Pending', 'Processing', 'Completed'].map((s) => `<button type="button" class="sort-pill ${orderStatusTab === s ? 'active' : ''}" data-order-tab="${s}">${s}</button>`).join('')}
    </div>

    <div class="panel table-wrap">
      <table class="table">
        <thead><tr><th>Order ID</th><th>Date</th><th>Method</th><th>Status</th><th>Amount</th><th style="text-align:right">Action</th></tr></thead>
        <tbody>
          ${list.length ? list.map((o) => `
            <tr>
              <td class="mono"><b>#${esc(o.id)}</b></td>
              <td class="muted">${esc(o.date)}</td>
              <td>${esc(o.method)}</td>
              <td><span class="pill ${o.status === 'Completed' ? 'ok' : 'warn'}">${esc(o.status)}</span></td>
              <td class="mono" style="color:var(--emerald)">${cash(o.amount)}</td>
              <td style="text-align:right"><button type="button" class="btn btn-primary btn-sm" data-view-order="${esc(o.id)}">View</button></td>
            </tr>
          `).join('') : `<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:30px">No orders match this filter.</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
}

/* ---------------- Screen 10: Reports & Analytics ---------------- */
function viewReports() {
  const totalSales = state.orders.reduce((s, o) => s + Number(o.amount || 0), 0);
  const totalOrders = state.orders.length;
  const baseSeries = {
    '7D': [420, 610, 580, 790, 720, 940, Math.round(totalSales + 650)],
    '30D': [1800, 2400, 2150, 2900, 3200, 3600, Math.round(totalSales + 3850)],
    '3M': [6400, 7200, 8100, 7900, 9100, 10200, Math.round(totalSales + 10800)],
    '1Y': [18000, 22000, 25500, 24000, 29000, 33000, Math.round(totalSales + 36000)],
  }[reportTimeframe];
  const maxV = Math.max(...baseSeries, 100);
  const pts = baseSeries.map((v, i) => [40 + i * 100, 180 - Math.round((v / maxV) * 140)]);
  const linePath = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x},${y}`).join(' ');
  const areaPath = `${linePath} L${pts[pts.length - 1][0]},190 L${pts[0][0]},190 Z`;

  return `
    <div class="view-head">
      <div>
        <h1>Reports &amp; Analytics</h1>
        <p class="view-sub">Real-time store revenue and order throughput.</p>
      </div>
      <div class="pills-row">
        ${['7D', '30D', '3M', '1Y'].map((tf) => `<button type="button" class="sort-pill ${reportTimeframe === tf ? 'active' : ''}" data-tf="${tf}">${tf}</button>`).join('')}
      </div>
    </div>

    <div class="kpi-2">
      <div class="kpi-card">
        <div>
          <div class="muted" style="font-size:12px">Total Sales</div>
          <div class="metric-val" style="font-size:30px">${cash(totalSales)}</div>
          <div style="color:var(--emerald);font-size:12.5px;font-weight:600">↑ +18.4% vs previous ${reportTimeframe}</div>
        </div>
        <div class="kpi-icon emerald"><i class="fa-solid fa-dollar-sign"></i></div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="muted" style="font-size:12px">Total Orders</div>
          <div class="metric-val" style="font-size:30px">${totalOrders}</div>
          <div style="color:var(--emerald);font-size:12.5px;font-weight:600">↑ +12.1% vs previous ${reportTimeframe}</div>
        </div>
        <div class="kpi-icon purple"><i class="fa-solid fa-bag-shopping"></i></div>
      </div>
    </div>

    <div class="panel">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
        <h2 style="margin:0">Sales Overview (${reportTimeframe})</h2>
        <span class="pill purple" id="chart-hover-val">Hover points to inspect</span>
      </div>
      <svg viewBox="0 0 680 210" style="width:100%;height:auto;display:block">
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#7c3aed" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#6366f1" stop-opacity="0.0"/>
          </linearGradient>
        </defs>
        <path d="${areaPath}" fill="url(#areaGrad)"/>
        <path d="${linePath}" fill="none" stroke="#8b5cf6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        ${pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#6366f1" stroke="#f8fafc" stroke-width="2" style="cursor:pointer" data-pt-val="${cash(baseSeries[i])}"/>`).join('')}
      </svg>
    </div>
  `;
}

function viewSettings() {
  return `
    <div class="view-head">
      <div><h1>Settings</h1><p class="view-sub">Manage local demo state and preferences.</p></div>
    </div>
    <div class="panel" style="max-width:520px">
      <h2 style="margin:0 0 10px">Demo Storefront State</h2>
      <p class="muted" style="margin:0 0 16px">All 50 AAA games, orders, inventory logs, and employees are persisted locally in your browser.</p>
      <button type="button" class="btn btn-danger" id="reset-demo-btn"><i class="fa-solid fa-rotate-left"></i> Reset Demo Data</button>
    </div>
  `;
}

/* ---------------- Modals ---------------- */
function openModal(title, html, large = false) {
  $('.modal-backdrop')?.remove();
  const b = document.createElement('div');
  b.className = 'modal-backdrop';
  b.innerHTML = `
    <div class="modal ${large ? 'modal-lg' : ''}" role="dialog" aria-modal="true">
      <div class="modal-head">
        <h3>${esc(title)}</h3>
        <button type="button" class="btn btn-sm" data-close>✕</button>
      </div>
      ${html}
    </div>
  `;
  document.body.append(b);
  $$('[data-close]', b).forEach((x) => { x.onclick = () => b.remove(); });
  b.onclick = (e) => { if (e.target === b) b.remove(); };
  return b;
}

function openGameDetailModal(id) {
  const g = state.games.find((x) => x.id === Number(id));
  if (!g) return;
  const wished = state.wishlist.includes(g.id);
  const box = openModal(g.title, `
    <div class="detail-grid">
      <img class="detail-cover" src="${esc(g.image)}" alt="${esc(g.title)}" onerror="this.src='${fallbackImg(g.title)}'">
      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
          <div>
            ${g.discount > 0 ? `<s class="price-old" style="font-size:15px">${cash(g.price)}</s>` : ''}
            <span class="price-val" style="font-size:24px">${cash(salePrice(g))}</span>
            ${g.discount > 0 ? `<span class="pill purple" style="margin-left:8px">-${g.discount}% Winter Sale</span>` : ''}
          </div>
          <span style="color:var(--amber);font-weight:700">★ ${g.rating}</span>
        </div>
        <div class="pills-row" style="margin-bottom:12px">
          <span class="pill purple">${esc(g.platform)}</span>
          <span class="pill neutral">${esc(g.launcher)}</span>
          <span class="pill ok">${esc(g.genre)}</span>
        </div>
        <p style="margin:0 0 12px;color:#cbd5e1;font-size:13.5px">${esc(g.description)}</p>
        <div class="sys-box">
          <div style="font-weight:700;margin-bottom:6px;color:var(--text)">System Requirements</div>
          <div class="muted"><b>OS:</b> ${esc(g.specs.os)}</div>
          <div class="muted"><b>Processor:</b> ${esc(g.specs.processor)}</div>
          <div class="muted"><b>Memory:</b> ${esc(g.specs.memory)}</div>
        </div>
        <div style="display:flex;gap:8px;margin-top:14px">
          <button type="button" class="btn btn-primary" style="flex:1" id="modal-add-cart" ${g.stock < 1 ? 'disabled' : ''}>
            <i class="fa-solid fa-cart-plus"></i> Add to Cart
          </button>
          <button type="button" class="btn" id="modal-wish-btn">
            <i class="${wished ? 'fa-solid' : 'fa-regular'} fa-heart" style="color:${wished ? '#f43f5e' : 'inherit'}"></i>
            ${wished ? 'Wishlisted' : 'Add to Wishlist'}
          </button>
        </div>
      </div>
    </div>
  `, true);

  $('#modal-add-cart', box).onclick = () => { addToCart(g.id); box.remove(); };
  $('#modal-wish-btn', box).onclick = () => { toggleWish(g.id); box.remove(); openGameDetailModal(g.id); };
}

function addToCart(id) {
  const g = state.games.find((x) => x.id === Number(id));
  if (!g) return;
  const cur = state.cart[g.id] || 0;
  if (cur >= g.stock) return toast(`Only ${g.stock} key(s) in stock.`, true);
  state.cart[g.id] = cur + 1;
  saveState();
  toast(`${g.title} added to cart`);
  const badge = $('#cart-badge');
  if (badge) {
    badge.style.display = 'grid';
    badge.textContent = String(cartCount());
    badge.classList.remove('bump');
    void badge.offsetWidth;
    badge.classList.add('bump');
  }
}

function toggleWish(id) {
  const idx = state.wishlist.indexOf(Number(id));
  if (idx >= 0) state.wishlist.splice(idx, 1);
  else state.wishlist.push(Number(id));
  saveState();
  render();
}

function completeCheckout(method) {
  const entries = Object.entries(state.cart)
    .map(([id, qty]) => ({ game: state.games.find((g) => g.id === Number(id)), qty: Number(qty) }))
    .filter((x) => x.game && x.qty > 0);
  if (!entries.length) return;

  const total = Math.round(entries.reduce((s, x) => s + salePrice(x.game) * x.qty, 0) * 100) / 100;
  const orderId = 'ORD-' + Math.floor(4822 + Math.random() * 5000);
  const keys = [];
  let keyTotalCount = 0;

  for (const { game, qty } of entries) {
    game.stock = Math.max(0, game.stock - qty);
    game.salesCount += qty;
    keyTotalCount += qty;
    for (let i = 0; i < qty; i++) {
      keys.push({ title: game.title, launcher: game.launcher, code: genKey(game.title) });
    }
  }

  const order = {
    id: orderId,
    date: new Date().toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
    customer: state.role,
    method,
    status: 'Completed',
    amount: total,
    items: entries.map((x) => ({ gameId: x.game.id, title: x.game.title, launcher: x.game.launcher, price: x.game.price, qty: x.qty })),
    keys,
  };

  state.orders.unshift(order);
  state.soldKeysTotal += keyTotalCount;
  state.inventoryLogs.unshift({
    id: Date.now(),
    type: 'sale',
    delta: `-${keyTotalCount}`,
    label: `Order #${orderId} (${method})`,
    time: 'Just now',
  });
  state.notifications.unshift(`Order #${orderId} confirmed via ${method} (${cash(total)})`);
  state.cart = {};
  lastOrder = order;
  saveState();
  view = 'success';
  render();
}

/* ---------------- Wire Events ---------------- */
function wire() {
  $$('[data-nav]').forEach((b) => {
    b.onclick = () => {
      view = b.dataset.nav;
      showNotifs = false;
      $('#sidebar')?.classList.remove('open');
      $('#drawer-backdrop')?.classList.remove('open');
      render();
    };
  });

  $('#role-switcher').onchange = (e) => {
    state.role = e.target.value;
    saveState();
    toast(`Switched role to ${state.role}`);
    render();
  };

  $('#mobile-menu-btn').onclick = () => {
    $('#sidebar')?.classList.toggle('open');
    $('#drawer-backdrop')?.classList.toggle('open');
  };
  $('#drawer-backdrop').onclick = () => {
    $('#sidebar')?.classList.remove('open');
    $('#drawer-backdrop')?.classList.remove('open');
  };

  const ts = $('#top-search');
  if (ts) {
    ts.oninput = (e) => {
      searchQ = e.target.value;
      if (view !== 'storefront') view = 'storefront';
      render();
      const inp = $('#top-search');
      if (inp) { inp.focus(); inp.setSelectionRange(searchQ.length, searchQ.length); }
    };
  }

  $('#notif-btn').onclick = () => { showNotifs = !showNotifs; render(); };
  $('#clear-notifs')?.addEventListener('click', () => { state.notifications = []; saveState(); render(); });

  // Screen 1 Storefront
  $$('[data-sort]').forEach((b) => { b.onclick = () => { setSortBy(b.dataset.sort); render(); }; });
  $$('[data-filter-genre]').forEach((cb) => {
    cb.onchange = () => {
      const g = cb.dataset.filterGenre;
      selectedGenres = cb.checked ? [...selectedGenres, g] : selectedGenres.filter((x) => x !== g);
      render();
    };
  });
  $$('[data-filter-plat]').forEach((cb) => {
    cb.onchange = () => {
      const p = cb.dataset.filterPlat;
      selectedPlatforms = cb.checked ? [...selectedPlatforms, p] : selectedPlatforms.filter((x) => x !== p);
      render();
    };
  });
  const clearAllFilters = () => { selectedGenres = []; selectedPlatforms = []; selectedTags = []; searchQ = ''; render(); };
  $('#reset-filters')?.addEventListener('click', clearAllFilters);
  $('#clear-empty-filters')?.addEventListener('click', clearAllFilters);
  $$('[data-view-mode]').forEach((b) => {
    b.onclick = () => {
      setViewMode(b.dataset.viewMode);
      render();
    };
  });
  $$('[data-tag]').forEach((b) => {
    b.onclick = () => {
      const t = b.dataset.tag;
      if (t === '__ALL__') selectedTags = [];
      else selectedTags = selectedTags.includes(t) ? selectedTags.filter((x) => x !== t) : [...selectedTags, t];
      render();
    };
  });
  $('#toggle-tags-more')?.addEventListener('click', () => { showAllTags = !showAllTags; render(); });
  $$('[data-wish]').forEach((b) => { b.onclick = () => toggleWish(b.dataset.wish); });
  $$('[data-detail]').forEach((b) => { b.onclick = () => openGameDetailModal(b.dataset.detail); });
  $$('[data-add]').forEach((b) => { b.onclick = () => addToCart(b.dataset.add); });

  // Screen 3 Cart
  $$('[data-step]').forEach((b) => {
    b.onclick = () => {
      const id = Number(b.dataset.id);
      const g = state.games.find((x) => x.id === id);
      const next = (state.cart[id] || 0) + Number(b.dataset.step);
      if (next <= 0) delete state.cart[id];
      else state.cart[id] = Math.min(g ? g.stock : 99, next);
      saveState();
      render();
    };
  });
  $$('[data-rm]').forEach((b) => {
    b.onclick = () => { delete state.cart[Number(b.dataset.rm)]; saveState(); render(); };
  });
  $('#clear-cart')?.addEventListener('click', () => { state.cart = {}; saveState(); render(); });

  // Screen 4 Checkout
  $$('input[name="paymethod"]').forEach((r) => {
    r.onchange = () => { payMethod = r.value; render(); };
  });
  $('#confirm-pay')?.addEventListener('click', () => completeCheckout(payMethod));
  $('#card-pay-form')?.addEventListener('submit', (e) => { e.preventDefault(); completeCheckout('Card'); });

  // Screen 5 Copy Keys
  $$('[data-copy]').forEach((b) => {
    b.onclick = async () => {
      try { await navigator.clipboard.writeText(b.dataset.copy); } catch {}
      b.classList.add('btn-success');
      b.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
      toast(`Copied ${b.dataset.copy}`);
      setTimeout(() => {
        b.classList.remove('btn-success');
        b.innerHTML = '<i class="fa-regular fa-copy"></i> Copy';
      }, 2000);
    };
  });

  // Screen 6 Employees
  const es = $('#emp-search');
  if (es) {
    es.oninput = (e) => {
      empSearch = e.target.value;
      render();
      const inp = $('#emp-search');
      if (inp) { inp.focus(); inp.setSelectionRange(empSearch.length, empSearch.length); }
    };
  }
  $('#add-emp-btn')?.addEventListener('click', () => {
    const box = openModal('Add Employee', `
      <form id="emp-form">
        <div class="field"><label>Name</label><input name="name" required placeholder="Full name"></div>
        <div class="field"><label>Email</label><input name="email" type="email" required placeholder="name@gamehub.io"></div>
        <div class="field"><label>Role</label><select name="role"><option>Admin</option><option selected>Manager</option><option>Moderator</option></select></div>
        <button class="btn btn-primary" style="width:100%">Create Employee</button>
      </form>
    `);
    $('#emp-form', box).onsubmit = (e) => {
      e.preventDefault();
      const fd = Object.fromEntries(new FormData(e.target));
      state.employees.push({ id: Date.now(), ...fd, status: 'Active' });
      saveState();
      box.remove();
      toast('Employee added');
      render();
    };
  });
  $$('[data-toggle-emp]').forEach((b) => {
    b.onclick = () => {
      const emp = state.employees.find((x) => x.id === Number(b.dataset.toggleEmp));
      if (emp) emp.status = emp.status === 'Active' ? 'Inactive' : 'Active';
      saveState();
      render();
    };
  });
  $$('[data-del-emp]').forEach((b) => {
    b.onclick = () => {
      state.employees = state.employees.filter((x) => x.id !== Number(b.dataset.delEmp));
      saveState();
      toast('Employee removed');
      render();
    };
  });

  // Screen 7 Manage Games
  $$('[data-admin-plat]').forEach((b) => { b.onclick = () => { adminPlatFilter = b.dataset.adminPlat; render(); }; });
  $('#add-game-btn')?.addEventListener('click', () => openEditGameModal());
  $$('[data-edit-game]').forEach((b) => {
    b.onclick = () => openEditGameModal(state.games.find((x) => x.id === Number(b.dataset.editGame)));
  });
  $$('[data-del-game]').forEach((b) => {
    b.onclick = () => {
      state.games = state.games.filter((x) => x.id !== Number(b.dataset.delGame));
      saveState();
      toast('Game deleted');
      render();
    };
  });

  // Screen 8 Inventory
  $('#restock-btn')?.addEventListener('click', () => {
    const box = openModal('Restock Keys', `
      <form id="restock-form">
        <div class="field"><label>Game</label><select name="gameId">${state.games.map((g) => `<option value="${g.id}">${esc(g.title)} (${g.stock})</option>`).join('')}</select></div>
        <div class="field"><label>Quantity to Add</label><input name="qty" type="number" min="1" value="25" required></div>
        <button class="btn btn-primary" style="width:100%">Confirm Restock</button>
      </form>
    `);
    $('#restock-form', box).onsubmit = (e) => {
      e.preventDefault();
      const fd = Object.fromEntries(new FormData(e.target));
      const g = state.games.find((x) => x.id === Number(fd.gameId));
      const q = Number(fd.qty || 0);
      if (g && q > 0) {
        g.stock += q;
        state.inventoryLogs.unshift({ id: Date.now(), type: 'restock', delta: `+${q}`, label: `Restocked ${g.title}`, time: 'Just now' });
        saveState();
      }
      box.remove();
      toast('Inventory restocked');
      render();
    };
  });

  // Screen 9 Orders
  $$('[data-order-tab]').forEach((b) => { b.onclick = () => { orderStatusTab = b.dataset.orderTab; render(); }; });
  const omf = $('#order-method-filter');
  if (omf) omf.onchange = (e) => { orderMethodFilter = e.target.value; render(); };
  $$('[data-view-order]').forEach((b) => {
    b.onclick = () => {
      const o = state.orders.find((x) => x.id === b.dataset.viewOrder);
      if (!o) return;
      openModal(`Order #${o.id}`, `
        <div class="muted" style="margin-bottom:12px">${esc(o.date)} · ${esc(o.method)} · <b style="color:var(--emerald)">${cash(o.amount)}</b></div>
        ${o.keys.length ? o.keys.map((k) => `
          <div class="key-item">
            <div><b>${esc(k.title)}</b><div class="muted" style="font-size:12px">${esc(k.launcher)} Key</div></div>
            <span class="key-code">${esc(k.code)}</span>
          </div>
        `).join('') : '<div class="muted">Payment pending — keys will unlock once paid.</div>'}
      `);
    };
  });

  // Screen 10 Reports
  $$('[data-tf]').forEach((b) => { b.onclick = () => { reportTimeframe = b.dataset.tf; render(); }; });
  $$('[data-pt-val]').forEach((c) => {
    c.onmouseenter = () => { const el = $('#chart-hover-val'); if (el) el.textContent = `Sales: ${c.dataset.ptVal}`; };
  });

  // Settings
  $('#reset-demo-btn')?.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    state = loadState();
    toast('Demo data reset');
    render();
  });
}

function openEditGameModal(g = null) {
  const box = openModal(g ? `Edit ${g.title}` : 'Add Game', `
    <form id="game-form">
      <div class="field"><label>Title</label><input name="title" required value="${esc(g?.title || '')}"></div>
      <div class="formgrid">
        <div class="field"><label>Price ($)</label><input name="price" type="number" step="0.01" required value="${g?.price ?? 49.99}"></div>
        <div class="field"><label>Genre</label><select name="genre">${['Action', 'RPG', 'FPS', 'Horror', 'Fighting', 'Strategy'].map((x) => `<option ${g?.genre === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
      </div>
      <div class="formgrid">
        <div class="field"><label>Platform</label><select name="platform">${['PC', 'PlayStation', 'Xbox', 'Nintendo'].map((x) => `<option ${g?.platform === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
        <div class="field"><label>Launcher</label><input name="launcher" required value="${esc(g?.launcher || 'Steam')}"></div>
      </div>
      <div class="field"><label>Cover Image URL</label><input name="image" required value="${esc(g?.image || 'https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg')}"></div>
      <button class="btn btn-primary" style="width:100%">Save Game</button>
    </form>
  `);
  $('#game-form', box).onsubmit = (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    if (g) {
      Object.assign(g, { ...fd, price: Number(fd.price) });
    } else {
      state.games.unshift({
        id: Date.now(),
        ...fd,
        price: Number(fd.price),
        rating: 4.8,
        stock: 20,
        salesCount: 0,
        description: 'Newly added AAA digital title.',
        specs: { os: 'Windows 10/11', processor: 'Intel i5 / Ryzen 5', memory: '16 GB RAM' },
      });
    }
    saveState();
    box.remove();
    toast('Catalog updated');
    render();
  };
}

function initWinterSnow() {
  const canvas = $('#winter-snow-canvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;
  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const flakes = Array.from({ length: 55 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 1.2 + Math.random() * 2.4,
    vy: 0.45 + Math.random() * 1.15,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.25 + Math.random() * 0.5,
  }));

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.phase += 0.015;
      f.y += f.vy;
      f.x += Math.sin(f.phase) * 0.45;
      if (f.y > h + 8) { f.y = -8; f.x = Math.random() * w; }
      if (f.x > w + 8) f.x = -8;
      if (f.x < -8) f.x = w + 8;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(224, 242, 254, ${f.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

setInterval(() => {
  const el = $('#winter-countdown');
  if (el) el.textContent = winterCountdownText();
}, 1000);

render();
initWinterSnow();
