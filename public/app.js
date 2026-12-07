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
  { id: 4, name: 'ashwnairai', email: 'ashwani@gamehub.io', role: 'Moderator', status: 'Active' },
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
    // Accept any saved catalog size: admins can add or delete games.
    if (raw && Array.isArray(raw.games) && Array.isArray(raw.orders)) {
      raw.games = ensureDiscounts(raw.games);
      if (Array.isArray(raw.employees)) {
        const employee = raw.employees.find((e) => e?.id === 4 && e.name === 'Maya Chen');
        if (employee) employee.name = DEFAULT_EMPLOYEES.find((e) => e.id === 4).name;
      }
      return raw;
    }
  } catch { }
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
let empSearch = '';
let payMethod = 'eSewa';
let lastOrder = null;
let showNotifs = false;
let onlyWishlist = false;
let heroIndex = 0;
saveState(); // pin first-load random discounts so they don't change on every reload

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

const cash = (n) => '$' + Number(n || 0).toFixed(2);
const salePrice = (g) => Math.round(Number(g.price || 0) * (1 - Number(g.discount || 0) / 100) * 100) / 100;
const esc = (x = '') => String(x).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fallbackImg = (title) => `https://placehold.co/460x215/12151c/b8f13a?text=${encodeURIComponent(title || 'Game')}`;
// Steam serves a wide hero image next to header.jpg; other URLs fall back to the cover itself.
const heroImg = (g) => (/\/header\.jpg$/.test(g.image || '') ? g.image.replace(/header\.jpg$/, 'library_hero.jpg') : g.image);
const coverImg = (g, cls = 'cover-img', lazy = true) =>
  `<img class="${cls}" src="${esc(g.image)}" data-fallback="${esc(fallbackImg(g.title))}" alt="${esc(g.title)}" width="460" height="215" decoding="async"${lazy ? ' loading="lazy"' : ''}>`;

// One delegated handler instead of inline onerror (inline JS broke on titles with apostrophes).
document.addEventListener('error', (e) => {
  const img = e.target;
  if (img.tagName !== 'IMG' || !img.dataset.fallback) return;
  const next = img.dataset.fallback;
  delete img.dataset.fallback; // only one retry, no loops
  img.src = next;
}, true);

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
  reports: ['fa-chart-line', 'Reports'],
  employees: ['fa-users-gear', 'Employees'],
  games: ['fa-gamepad', 'Games'],
  inventory: ['fa-boxes-stacked', 'Inventory'],
  orders: ['fa-receipt', 'Orders'],
  cart: ['fa-cart-shopping', 'Cart'],
  settings: ['fa-gear', 'Settings'],
};

// Re-renders replace the DOM; remember what had focus so keyboard users keep their place.
function focusKey() {
  const a = document.activeElement;
  if (!a || a === document.body || !app.contains(a)) return null;
  if (a.id) return { sel: `#${CSS.escape(a.id)}`, caret: a.selectionStart };
  const attr = [...a.attributes].find((x) => x.name.startsWith('data-'));
  return attr ? { sel: `[${attr.name}="${CSS.escape(attr.value)}"]` } : null;
}
function restoreFocus(k) {
  const el = k && $(k.sel);
  if (!el) return;
  el.focus({ preventScroll: true });
  if (typeof k.caret === 'number' && el.setSelectionRange) el.setSelectionRange(k.caret, k.caret);
}

function renderMain() {
  const k = focusKey();
  $('#view-root').innerHTML = renderView();
  wire();
  restoreFocus(k);
}

function setDrawer(open) {
  $('#sidebar')?.classList.toggle('open', open);
  $('#drawer-backdrop')?.classList.toggle('open', open);
  $('#mobile-menu-btn')?.setAttribute('aria-expanded', String(open));
}

function render() {
  const k = focusKey();
  const allowed = roleTabs();
  if (!allowed.includes(view) && !['cart', 'checkout', 'success'].includes(view)) {
    view = 'storefront';
  }
  const cCount = cartCount();

  app.innerHTML = `
    <a class="skip-link" href="#view-root">Skip to content</a>
    <div class="drawer-backdrop" id="drawer-backdrop"></div>
    <div class="app-shell">
      <aside class="sidebar" id="sidebar" aria-label="Main navigation">
        <button type="button" class="brand" data-nav="storefront" aria-label="GameHub home">
          <span class="mark" aria-hidden="true"><i class="fa-solid fa-gamepad"></i></span>
          <span>
            <span class="brand-name">GameHub</span>
            <span class="brand-sub">Digital Key Store</span>
          </span>
        </button>

        <nav class="side-nav">
          ${allowed.map((k) => {
    const [ic, label] = NAV_DEF[k];
    const badge = k === 'cart' && cCount ? `<span class="nav-badge">${cCount}</span>` : '';
    return `<button type="button" class="nav-item ${view === k ? 'active' : ''}" data-nav="${k}" ${view === k ? 'aria-current="page"' : ''}><i class="fa-solid ${ic}" aria-hidden="true"></i><span>${label}</span>${badge}</button>`;
  }).join('')}
        </nav>

        <div class="role-box">
          <label for="role-switcher">Demo role</label>
          <select id="role-switcher" class="input">
            ${['Admin', 'Manager', 'Moderator', 'Customer'].map((r) => `<option value="${r}" ${state.role === r ? 'selected' : ''}>${r}</option>`).join('')}
          </select>
          <p class="role-hint">Switch roles to preview customer and staff views.</p>
        </div>

        <div class="side-footer">
          <span>${state.games.length} games</span><span aria-hidden="true">·</span>
          <span>${state.games.reduce((a, g) => a + g.stock, 0)} keys in stock</span>
        </div>
      </aside>

      <div class="main-wrap">
        <header class="topbar">
          <button type="button" class="icon-btn mobile-menu-btn" id="mobile-menu-btn" aria-label="Open menu" aria-controls="sidebar" aria-expanded="false"><i class="fa-solid fa-bars" aria-hidden="true"></i></button>
          <form class="top-search" role="search" id="search-form">
            <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
            <label for="top-search" class="sr-only">Search the store</label>
            <input type="search" id="top-search" placeholder="Search games, genres, launchers…" value="${esc(searchQ)}" autocomplete="off">
            <kbd class="search-kbd" aria-hidden="true">/</kbd>
          </form>

          <div class="top-right">
            <button type="button" class="icon-btn" data-nav="cart" aria-label="Cart, ${cCount} item${cCount === 1 ? '' : 's'}">
              <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>
              <span class="badge-count" id="cart-badge" ${cCount ? '' : 'hidden'}>${cCount}</span>
            </button>
            <button type="button" class="icon-btn" id="notif-btn" aria-label="Notifications" aria-expanded="${showNotifs}" aria-haspopup="true">
              <i class="fa-solid fa-bell" aria-hidden="true"></i>
              ${state.notifications.length ? `<span class="badge-count alt">${state.notifications.length}</span>` : ''}
            </button>
            <button type="button" class="avatar-btn" data-nav="settings" aria-label="Account settings (${esc(state.role)})">
              <span class="avatar" aria-hidden="true">${esc(state.role[0])}</span>
              <span class="avatar-name">${esc(state.role)}</span>
            </button>

            ${showNotifs ? `
              <div class="notif-pop" role="dialog" aria-label="Notifications">
                <div class="notif-head">
                  <b>Notifications</b>
                  ${state.notifications.length ? '<button type="button" class="btn btn-ghost btn-sm" id="clear-notifs">Clear all</button>' : ''}
                </div>
                ${state.notifications.length ? state.notifications.slice(0, 6).map((n) => `<div class="notif-item">${esc(n)}</div>`).join('') : '<div class="notif-empty"><i class="fa-regular fa-bell-slash" aria-hidden="true"></i> You\'re all caught up.</div>'}
              </div>
            ` : ''}
          </div>
        </header>

        <main class="view-container" id="view-root" tabindex="-1">
          ${renderView()}
        </main>
      </div>
    </div>
  `;

  wire();
  restoreFocus(k);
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
  // Cache on the games array identity too: edits/stock changes must invalidate it.
  const key = JSON.stringify([state.games.map((g) => `${g.id}:${g.stock}:${g.price}:${g.title}`).join(), searchQ, selectedGenres, selectedPlatforms, selectedTags, sortBy, onlyWishlist && state.wishlist]);
  if (key === _filterCacheKey) return _filterCacheVal;
  const q = searchQ.trim().toLowerCase();
  const selectedLower = selectedTags.map((t) => t.toLowerCase());
  let list = state.games.filter((g) => {
    if (onlyWishlist && !state.wishlist.includes(g.id)) return false;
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

const GENRES = ['Action', 'RPG', 'FPS', 'Horror', 'Fighting', 'Strategy'];
const PLATFORMS = ['PC', 'PlayStation', 'Xbox', 'Nintendo'];
const GENRE_ICONS = { Action: 'fa-bolt', RPG: 'fa-dragon', FPS: 'fa-crosshairs', Horror: 'fa-skull', Fighting: 'fa-hand-fist', Strategy: 'fa-chess-knight' };

function featuredGames() {
  return [...state.games].filter((g) => g.stock > 0).sort((a, b) => b.salesCount - a.salesCount).slice(0, 5);
}

function priceBlock(g, size = '') {
  const finalP = salePrice(g);
  return `
    <div class="price ${size}">
      ${g.discount > 0 ? `<span class="disc-badge">-${g.discount}%</span>` : ''}
      <span class="price-stack">
        ${g.discount > 0 ? `<s class="price-old">${cash(g.price)}</s>` : ''}
        <span class="price-val">${cash(finalP)}</span>
      </span>
    </div>`;
}

function viewHero() {
  const feats = featuredGames();
  if (!feats.length) return '';
  const g = feats[heroIndex % feats.length];
  return `
    <section class="hero" aria-label="Featured games">
      <div class="hero-main">
        <img class="hero-bg" src="${esc(heroImg(g))}" data-fallback="${esc(g.image)}" alt="" decoding="async" fetchpriority="high">
        <div class="hero-content">
          <span class="eyebrow">Featured · ${esc(g.genre)}</span>
          <h1 class="hero-title">${esc(g.title)}</h1>
          <p class="hero-desc">${esc(g.description)}</p>
          <div class="hero-meta">
            <span><i class="fa-solid fa-star" aria-hidden="true"></i> ${g.rating}</span>
            <span>${esc(g.platform)} · ${esc(g.launcher)}</span>
            <span>${g.salesCount.toLocaleString()} sold</span>
          </div>
          <div class="hero-actions">
            ${priceBlock(g, 'price-lg')}
            <button type="button" class="btn btn-primary btn-lg" data-add="${g.id}"><i class="fa-solid fa-cart-plus" aria-hidden="true"></i> Add to cart</button>
            <button type="button" class="btn btn-lg" data-detail="${g.id}">View details</button>
          </div>
        </div>
      </div>
      <div class="hero-rail" role="tablist" aria-label="Choose featured game">
        ${feats.map((f, i) => `
          <button type="button" class="hero-thumb ${f.id === g.id ? 'active' : ''}" data-hero="${i}" role="tab" aria-selected="${f.id === g.id}">
            ${coverImg(f, 'hero-thumb-img', false)}
            <span class="hero-thumb-title">${esc(f.title)}</span>
          </button>
        `).join('')}
      </div>
    </section>

    <div class="sale-strip">
      <span class="sale-strip-label"><i class="fa-solid fa-snowflake" aria-hidden="true"></i> <b>Winter Sale</b> — up to 20% off, applied automatically at checkout</span>
      <span class="sale-strip-timer"><i class="fa-regular fa-clock" aria-hidden="true"></i> Ends in <b id="winter-countdown">${winterCountdownText()}</b></span>
    </div>

    <section aria-labelledby="genres-heading" class="section">
      <div class="section-head"><h2 id="genres-heading">Browse by genre</h2></div>
      <div class="genre-grid">
        ${GENRES.map((name) => `
          <button type="button" class="genre-tile" data-genre-tile="${name}">
            <i class="fa-solid ${GENRE_ICONS[name]}" aria-hidden="true"></i>
            <span class="genre-name">${name}</span>
            <span class="genre-count">${state.games.filter((x) => x.genre === name).length} games</span>
          </button>
        `).join('')}
      </div>
    </section>
  `;
}

function viewStorefront() {
  const list = filteredGames();
  const filtering = selectedGenres.length || selectedPlatforms.length || selectedTags.length || searchQ.trim() || onlyWishlist;

  return `
    ${filtering ? '' : viewHero()}

    <div class="view-head" id="catalog">
      <div>
        <h2 class="catalog-title">${searchQ.trim() ? `Results for “${esc(searchQ.trim())}”` : 'All games'}</h2>
        <p class="view-sub">Verified digital keys, delivered instantly after checkout.</p>
      </div>
      <div class="sort-control">
        <label for="sort-select">Sort by</label>
        <select id="sort-select" class="input">
          ${VALID_SORTS.map((s) => `<option value="${s}" ${sortBy === s ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
      </div>
    </div>

    <div class="store-layout">
      <aside class="filter-panel" aria-label="Filters">
        <details class="filter-details" ${window.matchMedia('(min-width: 1201px)').matches ? 'open' : ''}>
          <summary><i class="fa-solid fa-sliders" aria-hidden="true"></i> Filters ${filtering ? '<span class="dot" aria-label="active"></span>' : ''}</summary>
          <fieldset class="filter-group">
            <legend class="filter-title">Genre</legend>
            ${GENRES.map((g) => `
              <label class="check-row">
                <input type="checkbox" data-filter-genre="${g}" ${selectedGenres.includes(g) ? 'checked' : ''}>
                <span>${g}</span>
              </label>
            `).join('')}
          </fieldset>
          <fieldset class="filter-group">
            <legend class="filter-title">Platform</legend>
            ${PLATFORMS.map((p) => `
              <label class="check-row">
                <input type="checkbox" data-filter-plat="${p}" ${selectedPlatforms.includes(p) ? 'checked' : ''}>
                <span>${p}</span>
              </label>
            `).join('')}
          </fieldset>
          <fieldset class="filter-group">
            <legend class="filter-title">Collection</legend>
            <label class="check-row">
              <input type="checkbox" id="only-wishlist" ${onlyWishlist ? 'checked' : ''}>
              <span>Wishlist only <span class="muted">(${state.wishlist.length})</span></span>
            </label>
          </fieldset>
          ${filtering ? `<button type="button" class="btn btn-sm btn-block" id="reset-filters">Reset filters</button>` : ''}
        </details>
      </aside>

      <div class="catalog">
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
          <span class="result-count" aria-live="polite">Showing <b>${list.length}</b> of ${state.games.length} games</span>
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
      <div class="empty-state">
        <i class="fa-solid fa-ghost" aria-hidden="true"></i>
        <h3>No games match your filters</h3>
        <p>${onlyWishlist && !state.wishlist.length ? 'Your wishlist is empty — tap the heart on any game to save it.' : 'Try a different search term or remove a few filters.'}</p>
        <button type="button" class="btn btn-primary" id="clear-empty-filters">Clear all filters</button>
      </div>
    `;
  }

  const wishBtn = (g) => {
    const wished = state.wishlist.includes(g.id);
    return `<button type="button" class="wish-btn ${wished ? 'wished' : ''}" data-wish="${g.id}" aria-pressed="${wished}" aria-label="${wished ? 'Remove' : 'Add'} ${esc(g.title)} ${wished ? 'from' : 'to'} wishlist">
      <i class="${wished ? 'fa-solid' : 'fa-regular'} fa-heart" aria-hidden="true"></i>
    </button>`;
  };
  const addBtn = (g, label = 'Add') => g.stock > 0
    ? `<button type="button" class="btn btn-primary btn-sm" data-add="${g.id}" aria-label="Add ${esc(g.title)} to cart"><i class="fa-solid fa-cart-plus" aria-hidden="true"></i> ${label}</button>`
    : `<button type="button" class="btn btn-sm" disabled>Sold out</button>`;
  const titleBtn = (g, cls = 'card-title') => `<h3 class="${cls}"><button type="button" class="title-link" data-detail="${g.id}">${esc(g.title)}</button></h3>`;

  if (viewMode === 'compact') {
    return `
      <div class="game-compact">
        ${list.map((g) => `
          <div class="compact-row">
            <div class="compact-left">
              ${titleBtn(g, 'compact-title')}
              <span class="compact-meta">${esc(g.genre)} · ${esc(g.launcher)}</span>
            </div>
            <div class="compact-right">
              ${priceBlock(g)}
              ${addBtn(g)}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  if (viewMode === 'list') {
    return `
      <div class="game-list">
        ${list.map((g) => `
          <article class="game-card list-card">
            <div class="cover-box">
              ${coverImg(g)}
              ${wishBtn(g)}
            </div>
            <div class="card-body">
              <div class="card-top">
                ${titleBtn(g)}
                <span class="rating"><i class="fa-solid fa-star" aria-hidden="true"></i> ${g.rating}</span>
              </div>
              <p class="list-desc">${esc(g.description)}</p>
              <div class="tag-row">
                <span class="pill">${esc(g.genre)}</span>
                <span class="pill">${esc(g.platform)} · ${esc(g.launcher)}</span>
                <span class="pill ${g.stock > 0 ? (g.stock < 10 ? 'warn' : 'ok') : 'bad'}">${g.stock > 0 ? `${g.stock} in stock` : 'Sold out'}</span>
              </div>
              <div class="card-actions">
                ${priceBlock(g)}
                <div class="btn-row">
                  <button type="button" class="btn btn-sm" data-detail="${g.id}">Details</button>
                  ${addBtn(g, 'Add to cart')}
                </div>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    `;
  }

  return `
    <div class="game-grid">
      ${list.map((g) => `
        <article class="game-card">
          <div class="cover-box">
            ${coverImg(g)}
            ${wishBtn(g)}
          </div>
          <div class="card-body">
            ${titleBtn(g)}
            <div class="card-meta">
              <span>${esc(g.genre)} · ${esc(g.launcher)}</span>
              <span class="rating"><i class="fa-solid fa-star" aria-hidden="true"></i> ${g.rating}</span>
            </div>
            <div class="card-actions">
              ${priceBlock(g)}
              ${addBtn(g)}
            </div>
          </div>
        </article>
      `).join('')}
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
            <div class="cart-info">
              ${coverImg(game, "cart-thumb", false)}
              <div class="cart-text">
                <button type="button" class="title-link cart-title" data-detail="${game.id}">${esc(game.title)}</button>
                <span class="muted small">${esc(game.launcher)} key · ${game.discount > 0 ? `<s class="price-old">${cash(game.price)}</s> ` : ''}${cash(salePrice(game))} each</span>
              </div>
            </div>
            <div class="cart-controls">
              <div class="stepper" role="group" aria-label="Quantity for ${esc(game.title)}">
                <button type="button" data-step="-1" data-id="${game.id}" aria-label="Decrease quantity">−</button>
                <span aria-live="polite">${qty}</span>
                <button type="button" data-step="1" data-id="${game.id}" aria-label="Increase quantity" ${qty >= game.stock ? 'disabled' : ''}>+</button>
              </div>
              <span class="price-val line-total">${cash(salePrice(game) * qty)}</span>
              <button type="button" class="icon-btn icon-btn-danger" data-rm="${game.id}" aria-label="Remove ${esc(game.title)} from cart"><i class="fa-solid fa-trash" aria-hidden="true"></i></button>
            </div>
          </div>
        `).join('') : `
          <div class="empty-state">
            <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>
            <h3>Your cart is empty</h3>
            <p>Find your next game in the store — keys are delivered instantly.</p>
            <button type="button" class="btn btn-primary" data-nav="storefront">Browse games</button>
          </div>`}
      </div>

      <div class="panel summary-panel">
        <h2 class="panel-title">Order summary</h2>
        <div class="summary-row"><span>Subtotal</span><span class="mono">${cash(subtotal)}</span></div>
        <div class="summary-row"><span>Winter Sale savings</span><span class="mono text-accent">−${cash(discount)}</span></div>
        <div class="summary-total"><span>Total</span><span class="mono">${cash(total)}</span></div>
        <button type="button" class="btn btn-primary btn-lg btn-block" data-nav="checkout" ${!items.length ? 'disabled' : ''}>
          Continue to payment <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </button>
        <p class="fine-print"><i class="fa-solid fa-bolt" aria-hidden="true"></i> Keys are delivered instantly to your order history.</p>
      </div>
    </div>
  `;
}

/* ---------------- Screen 4: Payment with eSewa / Khalti / Card ---------------- */
function qrSvg(color = '#0f172a') {
  const cells = [
    1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1,
    1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1,
    1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1,
    1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1,
    1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 1, 0, 1,
    1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1,
    1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1,
    0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0,
    1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0,
    0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1,
    1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1,
    1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 0,
    1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1,
    1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1,
    1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0, 0,
    1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 1,
    1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1,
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
    <ol class="steps" aria-label="Checkout progress">
      <li class="done">Cart</li><li class="current" aria-current="step">Payment</li><li>Keys</li>
    </ol>
    <div class="view-head">
      <div>
        <h1>Checkout</h1>
        <p class="view-sub">${items.reduce((s, x) => s + x.qty, 0)} item(s) · Total payable <b class="mono">${cash(total)}</b></p>
      </div>
      <button type="button" class="btn" data-nav="cart"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Back to cart</button>
    </div>

    <div class="split-main">
      <fieldset class="panel pay-methods">
        <legend class="panel-title">Payment method</legend>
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
      </fieldset>

      <div>
        ${payMethod === 'eSewa' ? `
          <div class="qr-card">
            <div class="qr-head esewa">eSewa — Pay with eSewa</div>
            <div class="qr-box" role="img" aria-label="Demo payment QR code">${qrSvg('#0f172a')}</div>
            <p class="qr-text">Demo QR — no payment is taken. Confirm below to simulate a successful payment of <b class="mono">${cash(total)}</b>.</p>
            <button type="button" class="btn btn-primary btn-lg btn-block" id="confirm-pay">Confirm eSewa Payment</button>
          </div>
        ` : payMethod === 'Khalti' ? `
          <div class="qr-card">
            <div class="qr-head khalti">Khalti — Pay with Khalti</div>
            <div class="qr-box" role="img" aria-label="Demo payment QR code">${qrSvg('#2e1065')}</div>
            <p class="qr-text">Demo QR — no payment is taken. Confirm below to simulate a successful payment of <b class="mono">${cash(total)}</b>.</p>
            <button type="button" class="btn btn-primary btn-lg btn-block" id="confirm-pay">Confirm Khalti Payment</button>
          </div>
        ` : `
          <form class="panel" id="card-pay-form" novalidate>
            <h2 class="panel-title">Card details</h2>
            <p class="notice"><i class="fa-solid fa-circle-info" aria-hidden="true"></i> Demo checkout — no payment is processed. Use a test number such as 4242 4242 4242 4242; never enter a real card.</p>
            <div class="field"><label for="cc-num">Card number</label><input id="cc-num" class="input" required inputmode="numeric" autocomplete="off" placeholder="4242 4242 4242 4242" maxlength="23" pattern="[0-9 ]{12,23}"></div>
            <div class="formgrid">
              <div class="field"><label for="cc-exp">Expiry (MM/YY)</label><input id="cc-exp" class="input" required inputmode="numeric" autocomplete="off" placeholder="12/28" maxlength="5" pattern="(0[1-9]|1[0-2])/[0-9]{2}"></div>
              <div class="field"><label for="cc-cvc">CVC</label><input id="cc-cvc" class="input" required inputmode="numeric" autocomplete="off" placeholder="123" maxlength="4" pattern="[0-9]{3,4}"></div>
            </div>
            <p class="form-error" id="card-error" role="alert" hidden></p>
            <button class="btn btn-primary btn-lg btn-block">Pay ${cash(total)}</button>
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
    <ol class="steps" aria-label="Checkout progress">
      <li class="done">Cart</li><li class="done">Payment</li><li class="current" aria-current="step">Keys</li>
    </ol>
    <div class="split-main">
      <div class="success-banner">
        <div class="success-check" aria-hidden="true"><i class="fa-solid fa-check"></i></div>
        <h1>Payment successful</h1>
        <p>Order <b>#${esc(o.id)}</b> is confirmed via <b>${esc(o.method)}</b> · ${cash(o.amount)}. Your keys are ready.</p>
        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap">
          <button type="button" class="btn btn-primary" data-nav="orders"><i class="fa-solid fa-receipt"></i> View Order Details</button>
          <button type="button" class="btn" data-nav="storefront">Back to Storefront</button>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <h2 class="panel-title"><i class="fa-solid fa-key text-accent" aria-hidden="true"></i> Your keys</h2>
          ${o.keys.length > 1 ? `<button type="button" class="btn btn-sm" data-copy="${esc(o.keys.map((k) => `${k.title}: ${k.code}`).join('\n'))}" data-copy-label="Copy all"><i class="fa-regular fa-copy" aria-hidden="true"></i> Copy all</button>` : ''}
        </div>
        ${o.keys.map((k) => `
          <div class="key-item">
            <div>
              <b style="display:block;font-size:14px">${esc(k.title)}</b>
              <span class="muted" style="font-size:12px">${esc(k.launcher)} Key</span>
              <div style="margin-top:6px"><span class="key-code">${esc(k.code)}</span></div>
            </div>
            <button type="button" class="btn btn-sm" data-copy="${esc(k.code)}" data-copy-label="Copy" aria-label="Copy key for ${esc(k.title)}">
              <i class="fa-regular fa-copy" aria-hidden="true"></i> Copy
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
        <input type="search" id="emp-search" class="input" placeholder="Search employees…" value="${esc(empSearch)}">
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
            ${coverImg(g)}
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
      <select class="input" style="width:auto" id="order-method-filter">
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
  const paid = state.orders.filter((o) => o.status === 'Completed');
  const revenue = paid.reduce((s, o) => s + Number(o.amount || 0), 0);
  const avg = paid.length ? revenue / paid.length : 0;
  const lowStock = state.games.filter((g) => g.stock < 10).sort((a, b) => a.stock - b.stock);
  const top = [...state.games].sort((a, b) => b.salesCount - a.salesCount).slice(0, 8);
  const maxSales = Math.max(1, ...top.map((g) => g.salesCount));
  const byMethod = {};
  for (const o of state.orders) byMethod[o.method] = (byMethod[o.method] || 0) + Number(o.amount || 0);
  const maxMethod = Math.max(1, ...Object.values(byMethod));
  const kpi = (label, value, icon) => `
    <div class="kpi-card">
      <div><div class="kpi-label">${label}</div><div class="metric-val">${value}</div></div>
      <div class="kpi-icon" aria-hidden="true"><i class="fa-solid ${icon}"></i></div>
    </div>`;
  const bar = (label, value, max, display) => `
    <div class="bar-row">
      <span class="bar-label" title="${esc(label)}">${esc(label)}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${Math.round((value / max) * 100)}%"></span></span>
      <span class="bar-val mono">${display}</span>
    </div>`;

  return `
    <div class="view-head">
      <div>
        <h1>Reports</h1>
        <p class="view-sub">Live figures from orders and inventory stored in this browser.</p>
      </div>
    </div>

    <div class="kpi-grid">
      ${kpi('Revenue (completed)', cash(revenue), 'fa-dollar-sign')}
      ${kpi('Orders', state.orders.length, 'fa-bag-shopping')}
      ${kpi('Avg. order value', cash(avg), 'fa-receipt')}
      ${kpi('Keys sold', state.soldKeysTotal, 'fa-key')}
    </div>

    <div class="report-grid">
      <div class="panel">
        <h2 class="panel-title">Best sellers (units sold)</h2>
        ${top.map((g) => bar(g.title, g.salesCount, maxSales, g.salesCount)).join('')}
      </div>
      <div class="panel">
        <h2 class="panel-title">Revenue by payment method</h2>
        ${Object.keys(byMethod).length ? Object.entries(byMethod).sort((a, b) => b[1] - a[1]).map(([m, v]) => bar(m, v, maxMethod, cash(v))).join('') : '<p class="muted">No orders yet.</p>'}
        <h2 class="panel-title" style="margin-top:24px">Low stock (under 10 keys)</h2>
        ${lowStock.length ? `<ul class="plain-list">${lowStock.map((g) => `<li><span>${esc(g.title)}</span><span class="pill ${g.stock ? 'warn' : 'bad'}">${g.stock} left</span></li>`).join('')}</ul>` : '<p class="muted">All titles have healthy stock.</p>'}
      </div>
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
    <div class="modal ${large ? 'modal-lg' : ''}" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div class="modal-head">
        <h3 id="modal-title">${esc(title)}</h3>
        <button type="button" class="icon-btn" data-close aria-label="Close dialog"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
      </div>
      <div class="modal-body">${html}</div>
    </div>
  `;
  const opener = document.activeElement;
  // Callers close with box.remove(): restore focus and page scroll there.
  b.remove = () => {
    Element.prototype.remove.call(b);
    document.body.classList.remove('modal-open');
    if (opener?.isConnected) opener.focus();
  };
  document.body.append(b);
  document.body.classList.add('modal-open');
  $$('[data-close]', b).forEach((x) => { x.onclick = () => b.remove(); });
  b.onclick = (e) => { if (e.target === b) b.remove(); };
  b.onkeydown = (e) => {
    if (e.key === 'Escape') return b.remove();
    if (e.key !== 'Tab') return;
    const f = $$('button:not([disabled]), input, select, textarea, a[href]', b);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  };
  ($('input, select', b) || $('[data-close]', b)).focus();
  return b;
}

function openGameDetailModal(id) {
  const g = state.games.find((x) => x.id === Number(id));
  if (!g) return;
  const wished = state.wishlist.includes(g.id);
  const inCart = state.cart[g.id] || 0;
  const similar = state.games.filter((x) => x.genre === g.genre && x.id !== g.id).sort((a, b) => b.rating - a.rating).slice(0, 4);
  const specs = g.specs || {};
  const box = openModal(g.title, `
    <div class="detail-hero">
      <img class="detail-hero-img" src="${esc(heroImg(g))}" data-fallback="${esc(g.image)}" alt="" decoding="async">
    </div>
    <div class="detail-grid">
      <div>
        <div class="tag-row">
          <span class="pill">${esc(g.genre)}</span>
          <span class="pill">${esc(g.platform)}</span>
          <span class="pill">${esc(g.launcher)} key</span>
          <span class="rating"><i class="fa-solid fa-star" aria-hidden="true"></i> ${g.rating} / 5</span>
        </div>
        <p class="detail-desc">${esc(g.description)}</p>
        <h4 class="detail-sub">System requirements</h4>
        <dl class="spec-list">
          <div><dt>OS</dt><dd>${esc(specs.os || '—')}</dd></div>
          <div><dt>Processor</dt><dd>${esc(specs.processor || '—')}</dd></div>
          <div><dt>Memory</dt><dd>${esc(specs.memory || '—')}</dd></div>
        </dl>
      </div>
      <aside class="buy-box">
        ${priceBlock(g, 'price-lg')}
        ${g.discount > 0 ? `<p class="save-note">You save ${cash(g.price - salePrice(g))} in the Winter Sale</p>` : ''}
        <p class="stock-note ${g.stock < 10 ? 'low' : ''}">${g.stock > 0 ? `<i class="fa-solid fa-circle-check" aria-hidden="true"></i> ${g.stock} keys in stock · instant delivery` : 'Sold out'}</p>
        <button type="button" class="btn btn-primary btn-lg btn-block" id="modal-buy-now" ${g.stock < 1 ? 'disabled' : ''}>Buy now</button>
        <button type="button" class="btn btn-block" id="modal-add-cart" ${g.stock < 1 ? 'disabled' : ''}>
          <i class="fa-solid fa-cart-plus" aria-hidden="true"></i> Add to cart${inCart ? ` (${inCart} in cart)` : ''}
        </button>
        <button type="button" class="btn btn-ghost btn-block" id="modal-wish-btn" aria-pressed="${wished}">
          <i class="${wished ? 'fa-solid' : 'fa-regular'} fa-heart" aria-hidden="true"></i> ${wished ? 'On your wishlist' : 'Add to wishlist'}
        </button>
        <p class="fine-print">${g.salesCount.toLocaleString()} sold · Redeem on ${esc(g.launcher)}</p>
      </aside>
    </div>
    ${similar.length ? `
      <h4 class="detail-sub">More ${esc(g.genre)} games</h4>
      <div class="similar-grid">
        ${similar.map((s) => `
          <button type="button" class="similar-card" data-similar="${s.id}">
            ${coverImg(s)}
            <span class="similar-title">${esc(s.title)}</span>
            <span class="price-val small">${cash(salePrice(s))}</span>
          </button>`).join('')}
      </div>` : ''}
  `, true);

  $('#modal-add-cart', box).onclick = () => { addToCart(g.id); box.remove(); };
  $('#modal-buy-now', box).onclick = () => {
    if (!state.cart[g.id]) addToCart(g.id);
    box.remove();
    view = 'checkout';
    render();
  };
  $('#modal-wish-btn', box).onclick = () => { toggleWish(g.id); box.remove(); openGameDetailModal(g.id); };
  $$('[data-similar]', box).forEach((b) => { b.onclick = () => { box.remove(); openGameDetailModal(b.dataset.similar); }; });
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
    badge.hidden = false;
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
  const short = entries.find((x) => x.qty > x.game.stock);
  if (short) {
    toast(`Only ${short.game.stock} key(s) left for ${short.game.title}. Please update your cart.`, true);
    view = 'cart';
    return render();
  }

  const total = Math.round(entries.reduce((s, x) => s + salePrice(x.game) * x.qty, 0) * 100) / 100;
  const orderId = 'ORD-' + (Math.max(4821, ...state.orders.map((o) => Number(String(o.id).split('-')[1]) || 0)) + 1);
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
      const changed = view !== b.dataset.nav;
      view = b.dataset.nav;
      showNotifs = false;
      setDrawer(false);
      render();
      if (changed) window.scrollTo(0, 0);
    };
  });

  $('#role-switcher').onchange = (e) => {
    state.role = e.target.value;
    saveState();
    toast(`Switched role to ${state.role}`);
    render();
  };

  $('#mobile-menu-btn').onclick = () => setDrawer(!$('#sidebar').classList.contains('open'));
  $('#drawer-backdrop').onclick = () => setDrawer(false);

  const ts = $('#top-search');
  if (ts) {
    ts.oninput = (e) => {
      searchQ = e.target.value;
      if (view !== 'storefront') { view = 'storefront'; return render(); }
      renderMain(); // keep the search box itself untouched while typing
    };
  }
  $('#search-form').onsubmit = (e) => { e.preventDefault(); $('#catalog')?.scrollIntoView({ behavior: 'smooth' }); };

  $('#notif-btn').onclick = () => { showNotifs = !showNotifs; render(); };
  $('#clear-notifs')?.addEventListener('click', () => { state.notifications = []; saveState(); render(); });

  // Screen 1 Storefront
  const sortSel = $('#sort-select');
  if (sortSel) sortSel.onchange = () => { setSortBy(sortSel.value); renderMain(); };
  $$('[data-hero]').forEach((b) => { b.onclick = () => { heroIndex = Number(b.dataset.hero); renderMain(); }; });
  $$('[data-genre-tile]').forEach((b) => {
    b.onclick = () => { selectedGenres = [b.dataset.genreTile]; renderMain(); $('#catalog')?.scrollIntoView({ behavior: 'smooth' }); };
  });
  const ow = $('#only-wishlist');
  if (ow) ow.onchange = () => { onlyWishlist = ow.checked; renderMain(); };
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
  const clearAllFilters = () => { selectedGenres = []; selectedPlatforms = []; selectedTags = []; searchQ = ''; onlyWishlist = false; render(); };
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
  $('#clear-cart')?.addEventListener('click', () => {
    if (!confirm('Remove all items from your cart?')) return;
    state.cart = {};
    saveState();
    render();
  });

  // Screen 4 Checkout
  $$('input[name="paymethod"]').forEach((r) => {
    r.onchange = () => { payMethod = r.value; render(); };
  });
  $('#confirm-pay')?.addEventListener('click', () => completeCheckout(payMethod));
  $('#card-pay-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const err = $('#card-error');
    $$('input', e.target).forEach((i) => i.removeAttribute('aria-invalid'));
    const bad = $$('input', e.target).find((i) => !i.checkValidity());
    if (bad) {
      err.textContent = `Please enter a valid ${bad.labels[0].textContent.toLowerCase()}.`;
      err.hidden = false;
      bad.setAttribute('aria-invalid', 'true');
      return bad.focus();
    }
    completeCheckout('Card');
  });

  // Screen 5 Copy Keys
  $$('[data-copy]').forEach((b) => {
    b.onclick = async () => {
      try {
        await navigator.clipboard.writeText(b.dataset.copy);
      } catch {
        return toast('Copy failed — select the key and copy it manually.', true);
      }
      const label = b.dataset.copyLabel || 'Copy';
      b.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> Copied';
      toast('Copied to clipboard');
      setTimeout(() => { b.innerHTML = `<i class="fa-regular fa-copy" aria-hidden="true"></i> ${label}`; }, 2000);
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
      const emp = state.employees.find((x) => x.id === Number(b.dataset.delEmp));
      if (!emp || !confirm(`Remove ${emp.name} from employees?`)) return;
      state.employees = state.employees.filter((x) => x.id !== emp.id);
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
      const game = state.games.find((x) => x.id === Number(b.dataset.delGame));
      if (!game || !confirm(`Delete ${game.title} from the catalog? This cannot be undone.`)) return;
      state.games = state.games.filter((x) => x.id !== game.id);
      delete state.cart[game.id];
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

  // Settings
  $('#reset-demo-btn')?.addEventListener('click', () => {
    if (!confirm('Reset all demo data? Orders, catalog edits, cart and wishlist in this browser will be lost.')) return;
    localStorage.removeItem(STORAGE_KEY);
    state = loadState();
    saveState();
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

setInterval(() => {
  const el = document.getElementById('winter-countdown');
  if (el) el.textContent = winterCountdownText();
}, 1000);

// Global shortcuts: "/" focuses search, Escape closes the mobile drawer and notifications.
document.addEventListener('keydown', (e) => {
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
  if (e.key === '/' && !typing && !document.querySelector('.modal-backdrop')) {
    e.preventDefault();
    document.getElementById('top-search')?.focus();
  } else if (e.key === 'Escape') {
    if (document.getElementById('sidebar')?.classList.contains('open')) setDrawer(false);
    if (showNotifs) { showNotifs = false; render(); }
  }
});

render();

