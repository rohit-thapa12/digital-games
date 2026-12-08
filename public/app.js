const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const app = $('#app');

const STORAGE_KEY = 'gamehub_state_v1';

const DEFAULT_GAMES = [
  { id: 1, title: "Red Dead Redemption 2", price: 59.99, genre: "Action", platform: "PC", launcher: "Rockstar", rating: 4.9, stock: 24, salesCount: 142, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg", description: "Epic tale of honor and loyalty in America at the dawn of the modern age." },
  { id: 2, title: "Grand Theft Auto V", price: 29.99, genre: "Action", platform: "PC", launcher: "Rockstar", rating: 4.8, stock: 35, salesCount: 210, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg", description: "Explore Los Santos and Blaine County in the complete GTAV story and Online." },
  { id: 3, title: "Cyberpunk 2077", price: 59.99, genre: "RPG", platform: "PC", launcher: "GOG", rating: 4.7, stock: 19, salesCount: 165, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg", description: "Open-world action-adventure RPG set in the megalopolis of Night City." },
  { id: 4, title: "Elden Ring", price: 59.99, genre: "RPG", platform: "PC", launcher: "Steam", rating: 4.9, stock: 28, salesCount: 198, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg", description: "Dark fantasy action-RPG set in the Lands Between with vast exploration." },
  { id: 5, title: "The Witcher 3: Wild Hunt", price: 39.99, genre: "RPG", platform: "Nintendo", launcher: "GOG", rating: 4.9, stock: 22, salesCount: 176, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg", description: "Become Geralt of Rivia, a monster slayer for hire across a war-torn continent." },
  { id: 6, title: "Baldur's Gate 3", price: 59.99, genre: "RPG", platform: "PC", launcher: "Steam", rating: 5.0, stock: 31, salesCount: 188, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/header.jpg", description: "Party-based Dungeons & Dragons RPG where choices shape a sweeping tale." },
  { id: 7, title: "God of War (2018)", price: 49.99, genre: "Action", platform: "PlayStation", launcher: "Steam", rating: 4.9, stock: 16, salesCount: 134, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1593500/header.jpg", description: "Kratos and Atreus embark on a brutal Norse journey across Midgar." },
  { id: 8, title: "God of War Ragnarök", price: 59.99, genre: "Action", platform: "PlayStation", launcher: "Steam", rating: 4.9, stock: 18, salesCount: 129, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2322010/header.jpg", description: "Journey across the Nine Realms as Fimbulwinter draws to a close." },
  { id: 9, title: "Marvel's Spider-Man Remastered", price: 59.99, genre: "Action", platform: "PlayStation", launcher: "Steam", rating: 4.8, stock: 15, salesCount: 112, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1817070/header.jpg", description: "Swing through Marvel's New York as an experienced Peter Parker." },
  { id: 10, title: "Marvel's Spider-Man 2", price: 59.99, genre: "Action", platform: "PlayStation", launcher: "Steam", rating: 4.8, stock: 14, salesCount: 105, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2651280/header.jpg", description: "Peter Parker and Miles Morales face Venom across an expanded New York." },
  { id: 11, title: "Hogwarts Legacy", price: 59.99, genre: "RPG", platform: "Nintendo", launcher: "Steam", rating: 4.7, stock: 21, salesCount: 149, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/990080/header.jpg", description: "Immersive open-world action RPG set in the 1800s wizarding world." },
  { id: 12, title: "Black Myth: Wukong", price: 59.99, genre: "Action", platform: "PC", launcher: "Steam", rating: 4.9, stock: 26, salesCount: 171, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2358720/header.jpg", description: "Action RPG rooted in Chinese mythology as the Destined One." },
  { id: 13, title: "Horizon Zero Dawn", price: 49.99, genre: "RPG", platform: "PlayStation", launcher: "Steam", rating: 4.7, stock: 17, salesCount: 94, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1151640/header.jpg", description: "Aloy's legendary quest in a future Earth ruled by Machines." },
  { id: 14, title: "Horizon Forbidden West", price: 59.99, genre: "RPG", platform: "PlayStation", launcher: "Steam", rating: 4.8, stock: 15, salesCount: 89, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2420110/header.jpg", description: "Explore distant lands and battle awe-inspiring machines as Aloy." },
  { id: 15, title: "The Last of Us Part I", price: 59.99, genre: "Action", platform: "PlayStation", launcher: "Steam", rating: 4.8, stock: 13, salesCount: 98, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1888930/header.jpg", description: "Emotional storytelling of Joel and Ellie in a ravaged civilization." },
  { id: 16, title: "The Last of Us Part II Remastered", price: 49.99, genre: "Action", platform: "PlayStation", launcher: "Steam", rating: 4.8, stock: 12, salesCount: 84, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2531310/header.jpg", description: "Ellie and Joel settle in Jackson five years after their journey." },
  { id: 17, title: "Resident Evil 4 (2023)", price: 39.99, genre: "Horror", platform: "PC", launcher: "Steam", rating: 4.9, stock: 20, salesCount: 137, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2050650/header.jpg", description: "Reimagined survival horror following Leon S. Kennedy's rescue mission." },
  { id: 18, title: "Resident Evil 2 (2019)", price: 39.99, genre: "Horror", platform: "PC", launcher: "Steam", rating: 4.9, stock: 18, salesCount: 118, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/883710/header.jpg", description: "Deadly virus engulfs Raccoon City in classic survival horror." },
  { id: 19, title: "Resident Evil Village", price: 39.99, genre: "Horror", platform: "PC", launcher: "Steam", rating: 4.7, stock: 16, salesCount: 109, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1196590/header.jpg", description: "Survival horror set in a snow-covered European village." },
  { id: 20, title: "Resident Evil Requiem", price: 69.99, genre: "Horror", platform: "PC", launcher: "Steam", rating: 4.8, stock: 14, salesCount: 72, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/3764200/header.jpg", description: "A chilling new chapter of survival horror in the Resident Evil universe." },
  { id: 21, title: "Sekiro: Shadows Die Twice", price: 59.99, genre: "Action", platform: "PC", launcher: "Steam", rating: 4.9, stock: 19, salesCount: 141, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/814380/header.jpg", description: "Carve your own path to vengeance in 1500s Sengoku Japan." },
  { id: 22, title: "Dark Souls III", price: 59.99, genre: "RPG", platform: "PC", launcher: "Steam", rating: 4.8, stock: 17, salesCount: 122, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/374320/header.jpg", description: "Journey into a universe filled with colossal enemies and dark ruins." },
  { id: 23, title: "Star Wars Jedi: Fallen Order", price: 39.99, genre: "Action", platform: "Xbox", launcher: "EA App", rating: 4.6, stock: 22, salesCount: 95, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1172380/header.jpg", description: "Galaxy-spanning Jedi adventure following Padawan Cal Kestis." },
  { id: 24, title: "Star Wars Battlefront II", price: 39.99, genre: "FPS", platform: "Xbox", launcher: "EA App", rating: 4.5, stock: 25, salesCount: 88, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1237950/header.jpg", description: "Master blaster, lightsaber, and Force across iconic Star Wars battles." },
  { id: 25, title: "Assassin's Creed Odyssey", price: 59.99, genre: "RPG", platform: "PC", launcher: "Ubisoft Connect", rating: 4.6, stock: 18, salesCount: 103, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/812140/header.jpg", description: "Forge your legend in Ancient Greece as a Spartan mercenary." },
  { id: 26, title: "Assassin's Creed Valhalla", price: 59.99, genre: "RPG", platform: "Xbox", launcher: "Ubisoft Connect", rating: 4.5, stock: 19, salesCount: 97, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2208920/header.jpg", description: "Become Eivor, a Viking warrior raiding across England's Dark Ages." },
  { id: 27, title: "Far Cry 5", price: 59.99, genre: "FPS", platform: "PC", launcher: "Ubisoft Connect", rating: 4.5, stock: 21, salesCount: 86, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/552520/header.jpg", description: "Stand against a fanatical doomsday cult in Hope County, Montana." },
  { id: 28, title: "Watch Dogs: Legion", price: 59.99, genre: "Action", platform: "Xbox", launcher: "Ubisoft Connect", rating: 4.2, stock: 15, salesCount: 64, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2239550/header.jpg", description: "Recruit anyone in near-future London to build a cyber resistance." },
  { id: 29, title: "Ghost Recon: Wildlands", price: 49.99, genre: "Strategy", platform: "PC", launcher: "Ubisoft Connect", rating: 4.6, stock: 17, salesCount: 79, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/460930/header.jpg", description: "Tactical 4-player co-op military shooter across vast open terrain." },
  { id: 30, title: "Doom Eternal", price: 39.99, genre: "FPS", platform: "Nintendo", launcher: "Steam", rating: 4.9, stock: 27, salesCount: 152, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/782330/header.jpg", description: "Become the Slayer and conquer demons across dimensions at blistering speed." },
  { id: 31, title: "Halo Infinite", price: 59.99, genre: "FPS", platform: "Xbox", launcher: "Steam", rating: 4.4, stock: 16, salesCount: 83, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1240440/header.jpg", description: "Explore Zeta Halo and confront the Banished as Master Chief." },
  { id: 32, title: "Halo: The Master Chief Collection", price: 39.99, genre: "FPS", platform: "Xbox", launcher: "Steam", rating: 4.8, stock: 24, salesCount: 131, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/976730/header.jpg", description: "Six classic Halo titles rebuilt for PC in one integrated collection." },
  { id: 33, title: "Call of Duty: Modern Warfare", price: 59.99, genre: "FPS", platform: "PC", launcher: "Steam", rating: 4.6, stock: 19, salesCount: 144, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2000950/header.jpg", description: "Visceral tactical campaign and intense competitive multiplayer." },
  { id: 34, title: "Call of Duty: Black Ops Cold War", price: 59.99, genre: "FPS", platform: "PC", launcher: "Steam", rating: 4.5, stock: 18, salesCount: 116, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1985810/header.jpg", description: "1980s Cold War covert operations, multiplayer, and Zombies." },
  { id: 35, title: "Battlefield 1", price: 39.99, genre: "FPS", platform: "PC", launcher: "EA App", rating: 4.8, stock: 23, salesCount: 121, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1238840/header.jpg", description: "Experience the dawn of all-out war across dynamic Great War battlefields." },
  { id: 36, title: "Battlefield V", price: 49.99, genre: "FPS", platform: "PC", launcher: "EA App", rating: 4.3, stock: 17, salesCount: 77, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1238810/header.jpg", description: "World War 2 combined arms warfare with destructible environments." },
  { id: 37, title: "Battlefield 6", price: 69.99, genre: "FPS", platform: "PC", launcher: "EA App", rating: 4.6, stock: 15, salesCount: 92, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2807960/header.jpg", description: "Next-gen large-scale squad-based tactical warfare." },
  { id: 38, title: "Monster Hunter: World", price: 29.99, genre: "Action", platform: "PC", launcher: "Steam", rating: 4.8, stock: 29, salesCount: 163, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/582010/header.jpg", description: "Battle gigantic monsters in living ecosystems with 14 weapon classes." },
  { id: 39, title: "Final Fantasy VII Remake", price: 69.99, genre: "RPG", platform: "PlayStation", launcher: "Steam", rating: 4.8, stock: 16, salesCount: 108, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1462040/header.jpg", description: "Cloud Strife descends on Midgar in this modern reimagining." },
  { id: 40, title: "Final Fantasy XV", price: 34.99, genre: "RPG", platform: "PC", launcher: "Steam", rating: 4.5, stock: 21, salesCount: 87, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/637650/header.jpg", description: "Road-trip RPG with Crown Prince Noctis and his loyal companions." },
  { id: 41, title: "NieR: Automata", price: 39.99, genre: "Action", platform: "Nintendo", launcher: "Steam", rating: 4.9, stock: 20, salesCount: 136, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/524220/header.jpg", description: "Action-RPG following YoRHa androids 2B and 9S in a machine war." },
  { id: 42, title: "Persona 5 Royal", price: 59.99, genre: "Strategy", platform: "Nintendo", launcher: "Steam", rating: 4.9, stock: 22, salesCount: 147, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1687950/header.jpg", description: "Join the Phantom Thieves of Hearts in Tokyo's stylish turn-based RPG." },
  { id: 43, title: "Persona 3 Reload", price: 69.99, genre: "Strategy", platform: "Xbox", launcher: "Steam", rating: 4.9, stock: 18, salesCount: 114, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2161700/header.jpg", description: "Awaken the power of Persona and explore the Dark Hour." },
  { id: 44, title: "Street Fighter 6", price: 59.99, genre: "Fighting", platform: "PC", launcher: "Steam", rating: 4.8, stock: 20, salesCount: 126, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1364780/header.jpg", description: "Next evolution of fighting with World Tour and Battle Hub." },
  { id: 45, title: "Tekken 8", price: 69.99, genre: "Fighting", platform: "PlayStation", launcher: "Steam", rating: 4.8, stock: 17, salesCount: 119, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1778820/header.jpg", description: "Fist Meets Fate with aggressive Heat System combat." },
  { id: 46, title: "Mortal Kombat 1", price: 49.99, genre: "Fighting", platform: "Nintendo", launcher: "Steam", rating: 4.4, stock: 19, salesCount: 91, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1971870/header.jpg", description: "Reborn Mortal Kombat Universe with Kameo Fighters." },
  { id: 47, title: "Dying Light 2 Stay Human", price: 59.99, genre: "Horror", platform: "PC", launcher: "Steam", rating: 4.5, stock: 16, salesCount: 85, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/534380/header.jpg", description: "Parkour and brutal melee survival in a zombie-overrun city." },
  { id: 48, title: "Metro Exodus", price: 29.99, genre: "FPS", platform: "PC", launcher: "Steam", rating: 4.8, stock: 24, salesCount: 128, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/412020/header.jpg", description: "Continent-spanning survival journey across post-apocalyptic Russia." },
  { id: 49, title: "Control", price: 39.99, genre: "Action", platform: "PC", launcher: "Steam", rating: 4.7, stock: 22, salesCount: 104, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/870780/header.jpg", description: "Wield supernatural abilities as the Director of the Federal Bureau of Control." },
  { id: 50, title: "Borderlands 3", price: 59.99, genre: "FPS", platform: "PC", launcher: "Steam", rating: 4.6, stock: 21, salesCount: 111, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/397540/header.jpg", description: "Shooter-looter mayhem packing bazillions of guns across new worlds." },
  { id: 51, title: "Sid Meier's Civilization VI", price: 59.99, genre: "Strategy", platform: "PC", launcher: "Steam", rating: 4.4, stock: 12, salesCount: 45, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/289070/header.jpg", description: "Guide a civilization from its first city to the space age, one turn at a time." },
  { id: 52, title: "Age of Empires IV: Anniversary Edition", price: 39.99, genre: "Strategy", platform: "PC", launcher: "Steam", rating: 4, stock: 19, salesCount: 82, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1466860/header.jpg", description: "Medieval real-time strategy with distinct civilizations and historical campaigns." },
  { id: 53, title: "Age of Empires II: Definitive Edition", price: 34.99, genre: "Strategy", platform: "PC", launcher: "Steam", rating: 4.2, stock: 26, salesCount: 119, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/813780/header.jpg", description: "The classic castle-age RTS, remastered with 4K visuals and new campaigns." },
  { id: 54, title: "Total War: WARHAMMER III", price: 59.99, genre: "Strategy", platform: "PC", launcher: "Steam", rating: 4.3, stock: 33, salesCount: 71, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1142710/header.jpg", description: "Lead fantasy armies through huge battles and a campaign into the Realm of Chaos." },
  { id: 55, title: "XCOM 2", price: 19.99, genre: "Strategy", platform: "PC", launcher: "Steam", rating: 4.4, stock: 15, salesCount: 108, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/268500/header.jpg", description: "Run a guerrilla resistance in tense, turn-based fights against alien occupiers." },
  { id: 56, title: "Stellaris", price: 49.99, genre: "Strategy", platform: "PC", launcher: "Steam", rating: 3.9, stock: 22, salesCount: 60, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/281990/header.jpg", description: "Build a spacefaring empire and meet strange neighbours across a living galaxy." },
  { id: 57, title: "Crusader Kings III", price: 49.99, genre: "Strategy", platform: "PC", launcher: "Steam", rating: 4.5, stock: 29, salesCount: 97, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1158310/header.jpg", description: "Scheme, marry and wage war to keep your medieval dynasty in power." },
  { id: 58, title: "Cities: Skylines", price: 29.99, genre: "Strategy", platform: "PC", launcher: "Steam", rating: 4.3, stock: 36, salesCount: 49, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/255710/header.jpg", description: "Plan roads, services and districts as your small town grows into a metropolis." },
  { id: 59, title: "Frostpunk", price: 29.99, genre: "Strategy", platform: "PC", launcher: "Steam", rating: 4.2, stock: 18, salesCount: 86, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/323190/header.jpg", description: "Keep the last city warm and make hard choices to survive an endless winter." },
  { id: 60, title: "Hearts of Iron IV", price: 49.99, genre: "Strategy", platform: "PC", launcher: "Steam", rating: 4.2, stock: 25, salesCount: 123, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/394360/header.jpg", description: "Command any nation's industry, diplomacy and armies through World War II." },
  { id: 61, title: "Company of Heroes 3", price: 59.99, genre: "Strategy", platform: "PC", launcher: "Steam", rating: 4, stock: 32, salesCount: 75, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1677280/header.jpg", description: "Squad-based WWII strategy across Italy and North Africa with destructible battlefields." },
  { id: 62, title: "GUILTY GEAR -STRIVE-", price: 39.99, genre: "Fighting", platform: "PC", launcher: "Steam", rating: 4.3, stock: 14, salesCount: 112, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1384160/header.jpg", description: "Stylish anime fighter with striking visuals, heavy hits and a loud rock soundtrack." },
  { id: 63, title: "DRAGON BALL FighterZ", price: 59.99, genre: "Fighting", platform: "PC", launcher: "Steam", rating: 4.3, stock: 21, salesCount: 64, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/678950/header.jpg", description: "Fast 3v3 tag battles that look like the anime in motion." },
  { id: 64, title: "Mortal Kombat 11", price: 49.99, genre: "Fighting", platform: "PC", launcher: "Steam", rating: 4.1, stock: 28, salesCount: 101, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/976310/header.jpg", description: "Brutal one-on-one fights, deep character customization and a time-bending story." },
  { id: 65, title: "TEKKEN 7", price: 39.99, genre: "Fighting", platform: "PC", launcher: "Steam", rating: 4.1, stock: 35, salesCount: 53, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/389730/header.jpg", description: "The Mishima family feud comes to a head in this technical 3D fighter." },
  { id: 66, title: "Injustice 2", price: 49.99, genre: "Fighting", platform: "PC", launcher: "Steam", rating: 4.3, stock: 17, salesCount: 90, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/627270/header.jpg", description: "DC heroes and villains clash while earning gear that changes how they fight." },
  { id: 67, title: "DRAGON BALL: Sparking! ZERO", price: 49.99, genre: "Fighting", platform: "PC", launcher: "Steam", rating: 4.2, stock: 24, salesCount: 127, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1790600/header.jpg", description: "Arena battles with a giant roster, flying combat and destructible stages." },
  { id: 68, title: "THE KING OF FIGHTERS XV", price: 39.99, genre: "Fighting", platform: "PC", launcher: "Steam", rating: 4.3, stock: 31, salesCount: 79, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1498570/header.jpg", description: "Classic 3v3 team fighting with quick, aggressive action and a large cast." },
  { id: 69, title: "Dead Space", price: 59.99, genre: "Horror", platform: "PC", launcher: "Steam", rating: 4.3, stock: 13, salesCount: 116, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1693980/header.jpg", description: "Engineer Isaac Clarke fights to survive a mining ship overrun by monsters in this remake." },
  { id: 70, title: "Alien: Isolation", price: 39.99, genre: "Horror", platform: "PC", launcher: "Steam", rating: 4, stock: 20, salesCount: 68, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/214490/header.jpg", description: "Hide, improvise and stay quiet while a single unstoppable Alien hunts you." },
  { id: 71, title: "Resident Evil 3", price: 39.99, genre: "Horror", platform: "PC", launcher: "Steam", rating: 3.9, stock: 27, salesCount: 105, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/952060/header.jpg", description: "Jill Valentine escapes a collapsing Raccoon City with Nemesis close behind." },
  { id: 72, title: "Resident Evil 7 Biohazard", price: 19.99, genre: "Horror", platform: "PC", launcher: "Steam", rating: 4.2, stock: 34, salesCount: 57, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/418370/header.jpg", description: "First-person survival horror inside the Baker family's decaying plantation." },
  { id: 73, title: "Outlast", price: 14.99, genre: "Horror", platform: "PC", launcher: "Steam", rating: 4, stock: 16, salesCount: 94, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/238320/header.jpg", description: "Explore a ruined asylum armed with nothing but a night-vision camcorder." },
  { id: 74, title: "Dead by Daylight", price: 19.99, genre: "Horror", platform: "PC", launcher: "Steam", rating: 4.5, stock: 23, salesCount: 46, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/381210/header.jpg", description: "Four survivors try to escape one killer in this asymmetric multiplayer hunt." },
  { id: 75, title: "Phasmophobia", price: 19.99, genre: "Horror", platform: "PC", launcher: "Steam", rating: 4.5, stock: 30, salesCount: 83, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/739630/header.jpg", description: "Team up as ghost hunters, gather evidence and get out alive." },
  { id: 76, title: "SILENT HILL 2", price: 69.99, genre: "Horror", platform: "PC", launcher: "Steam", rating: 4.5, stock: 12, salesCount: 120, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2124490/header.jpg", description: "James Sunderland searches a fog-bound town for his late wife in this remake." },
  { id: 77, title: "The Evil Within 2", price: 39.99, genre: "Horror", platform: "PC", launcher: "Steam", rating: 4, stock: 19, salesCount: 72, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/601430/header.jpg", description: "A detective enters a crumbling nightmare world to rescue his daughter." },
  { id: 78, title: "Titanfall 2", price: 29.99, genre: "FPS", platform: "PC", launcher: "Steam", rating: 4.3, stock: 26, salesCount: 109, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1237970/header.jpg", description: "Wall-running pilots and towering mechs in a superb campaign and fast multiplayer." },
  { id: 79, title: "DOOM", price: 19.99, genre: "FPS", platform: "PC", launcher: "Steam", rating: 4.3, stock: 33, salesCount: 61, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/379720/header.jpg", description: "Relentless demon slaying with huge guns and no time to take cover." },
  { id: 80, title: "BioShock Infinite", price: 29.99, genre: "FPS", platform: "PC", launcher: "Steam", rating: 4.7, stock: 15, salesCount: 98, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/8870/header.jpg", description: "Rescue Elizabeth from the floating city of Columbia with guns and strange powers." },
  { id: 81, title: "Wolfenstein II: The New Colossus", price: 39.99, genre: "FPS", platform: "PC", launcher: "Steam", rating: 4.3, stock: 22, salesCount: 50, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/612880/header.jpg", description: "BJ Blazkowicz sparks a second American revolution against an occupying regime." },
  { id: 82, title: "Prey", price: 29.99, genre: "FPS", platform: "PC", launcher: "Steam", rating: 4.5, stock: 29, salesCount: 87, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/480490/header.jpg", description: "Use alien abilities and clever tools to survive aboard space station Talos I." },
  { id: 83, title: "S.T.A.L.K.E.R. 2: Heart of Chornobyl", price: 59.99, genre: "FPS", platform: "PC", launcher: "Steam", rating: 4.5, stock: 36, salesCount: 124, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1643320/header.jpg", description: "Scavenge artifacts and outlast mutants in a vast, dangerous Exclusion Zone." },
  { id: 84, title: "Deep Rock Galactic", price: 29.99, genre: "FPS", platform: "PC", launcher: "Steam", rating: 4.3, stock: 18, salesCount: 76, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/548430/header.jpg", description: "Co-op space dwarves mine, blast and drink their way through alien caves." },
  { id: 85, title: "DOOM: The Dark Ages", price: 49.99, genre: "FPS", platform: "PC", launcher: "Steam", rating: 4.5, stock: 25, salesCount: 113, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/3017860/header.jpg", description: "A medieval prequel where the Slayer fights Hell's armies with shield and gun." },
  { id: 86, title: "The Elder Scrolls V: Skyrim Special Edition", price: 39.99, genre: "RPG", platform: "PC", launcher: "Steam", rating: 3.7, stock: 32, salesCount: 65, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/489830/header.jpg", description: "Roam a frozen land of dragons, guilds and dungeons entirely your own way." },
  { id: 87, title: "Fallout 4", price: 19.99, genre: "RPG", platform: "PC", launcher: "Steam", rating: 4.2, stock: 14, salesCount: 102, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/377160/header.jpg", description: "Leave Vault 111 to rebuild, scavenge and choose sides in post-nuclear Boston." },
  { id: 88, title: "Mass Effect Legendary Edition", price: 59.99, genre: "RPG", platform: "PC", launcher: "Steam", rating: 4.3, stock: 21, salesCount: 54, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1328670/header.jpg", description: "Commander Shepard's full trilogy, remastered, with choices that carry over." },
  { id: 89, title: "Disco Elysium - The Final Cut", price: 39.99, genre: "RPG", platform: "PC", launcher: "Steam", rating: 4.8, stock: 28, salesCount: 91, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/632470/header.jpg", description: "A detective with no memory solves a murder while arguing with his own mind." },
  { id: 90, title: "Divinity: Original Sin 2 - Definitive Edition", price: 44.99, genre: "RPG", platform: "PC", launcher: "Steam", rating: 4.7, stock: 35, salesCount: 128, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/435150/header.jpg", description: "Tactical turn-based combat and reactive storytelling, solo or with friends." },
  { id: 91, title: "Kingdom Come: Deliverance II", price: 59.99, genre: "RPG", platform: "PC", launcher: "Steam", rating: 4.5, stock: 17, salesCount: 80, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1771300/header.jpg", description: "Henry's grounded medieval adventure continues through war-torn Bohemia." },
  { id: 92, title: "Clair Obscur: Expedition 33", price: 59.99, genre: "RPG", platform: "PC", launcher: "Steam", rating: 4.5, stock: 24, salesCount: 117, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1903340/header.jpg", description: "Turn-based battles with real-time dodges on a quest to stop the Paintress." },
  { id: 93, title: "Lies of P", price: 59.99, genre: "RPG", platform: "PC", launcher: "Steam", rating: 4.5, stock: 31, salesCount: 69, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1627720/header.jpg", description: "A dark soulslike retelling of Pinocchio in a ruined Belle Époque city." },
  { id: 94, title: "Ghost of Tsushima DIRECTOR'S CUT", price: 59.99, genre: "Action", platform: "PC", launcher: "Steam", rating: 4.5, stock: 13, salesCount: 106, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2215430/header.jpg", description: "Samurai Jin Sakai defends his island home from the Mongol invasion." },
  { id: 95, title: "Hades", price: 24.99, genre: "Action", platform: "PC", launcher: "Steam", rating: 4.7, stock: 20, salesCount: 58, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1145360/header.jpg", description: "Battle out of the Underworld again and again in this sharp, story-rich roguelike." },
  { id: 96, title: "Devil May Cry 5", price: 29.99, genre: "Action", platform: "PC", launcher: "Steam", rating: 4.5, stock: 27, salesCount: 95, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/601150/header.jpg", description: "Three demon hunters, endless combos and gloriously over-the-top style." },
  { id: 97, title: "Hollow Knight", price: 14.99, genre: "Action", platform: "PC", launcher: "Steam", rating: 4.3, stock: 34, salesCount: 47, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/367520/header.jpg", description: "Explore a vast, hand-drawn insect kingdom full of secrets and tough bosses." },
  { id: 98, title: "DEATH STRANDING DIRECTOR'S CUT", price: 39.99, genre: "Action", platform: "PC", launcher: "Steam", rating: 4.3, stock: 16, salesCount: 84, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1850570/header.jpg", description: "Reconnect a fractured America one perilous delivery at a time." },
  { id: 99, title: "Batman: Arkham Knight", price: 19.99, genre: "Action", platform: "PC", launcher: "Steam", rating: 4.5, stock: 23, salesCount: 121, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/208650/header.jpg", description: "Glide and drive the Batmobile through Gotham in the Arkham saga's finale." },
  { id: 100, title: "Cuphead", price: 19.99, genre: "Action", platform: "PC", launcher: "Steam", rating: 4.4, stock: 30, salesCount: 73, image: "https://cdn.cloudflare.steamstatic.com/steam/apps/268910/header.jpg", description: "Tough run-and-gun boss battles drawn like a 1930s cartoon." },
];
const CATALOG_MAX = Math.max(...DEFAULT_GAMES.map((g) => g.id));

const DEFAULT_EMPLOYEES = [
  { id: 1, name: 'Rohit', email: 'rohit@gamehub.io', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Saurav', email: 'saurav@gamehub.io', role: 'Manager', status: 'Active' },
  { id: 3, name: 'Sumit', email: 'sumit@gamehub.io', role: 'Moderator', status: 'Active' },
  { id: 4, name: 'ashwnairai', email: 'ashwani@gamehub.io', role: 'Moderator', status: 'Active' },
];

const SAMPLE_PAYMENT = { paymentRef: 'DW-5A3E91C7', paidAt: '2026-12-06 15:14' };
const DEFAULT_ORDERS = [
  { id: 'ORD-4821', date: '2026-12-06 18:40', customer: 'Ashwani', method: 'eSewa', status: 'Completed', amount: 107.98, items: [{ gameId: 4, title: 'Elden Ring', launcher: 'Steam', price: 59.99, qty: 1 }, { gameId: 3, title: 'Cyberpunk 2077', launcher: 'GOG', price: 59.99, qty: 1 }], keys: [{ title: 'Elden Ring', launcher: 'Steam', code: 'ELDR-88A1-4F2C' }, { title: 'Cyberpunk 2077', launcher: 'GOG', code: 'CP77-9B31-7D1E' }] },
  { id: 'ORD-4820', date: '2026-12-06 15:12', customer: 'Ashwani', method: 'Khalti', status: 'Processing', amount: 53.99, items: [{ gameId: 6, title: "Baldur's Gate 3", launcher: 'Steam', price: 59.99, qty: 1 }], keys: [], ...SAMPLE_PAYMENT },
  { id: 'ORD-4819', date: '2026-12-05 20:05', customer: 'Alex Morgan', method: 'Card', status: 'Pending', amount: 26.99, items: [{ gameId: 2, title: 'Grand Theft Auto V', launcher: 'Rockstar', price: 29.99, qty: 1 }], keys: [] },
];

const DEFAULT_INVENTORY_LOGS = [
  { id: 1, type: 'restock', delta: '+500', label: 'Batch Restock · Direct Publisher Hub', time: 'Today, 2:15 PM' },
  { id: 2, type: 'sale', delta: '-200', label: 'Holiday Flash Bundle Allocation', time: 'Yesterday, 6:40 PM' },
  { id: 3, type: 'restock', delta: '+150', label: 'Nordic Keys · RPG & Strategy Pack', time: 'Dec 4, 11:20 AM' },
];

const steamId = (g) => (String(g?.image || '').match(/steam\/apps\/(\d+)\//) || [])[1];
// Requirements come from specs.js (keyed by Steam app id). Older saves stored a flat
// { os, processor, memory }; keep that as the minimum when no published data exists.
function withReqs(g) {
  if (g.specs?.minimum) return g;
  const real = typeof GAME_REQS !== 'undefined' && GAME_REQS[steamId(g)];
  return { ...g, specs: real ? structuredClone(real) : { minimum: g.specs || {}, recommended: null } };
}

// Simulated login; keep in step with the "Web store admin" row in the README.
// shortcut: this check runs in the browser, so anyone can read or bypass it; real access control needs server.js.
const DEMO_ADMIN = { username: 'rohit', password: 'admin123!' };
const ADMIN_SESSION = 'gamehub_admin'; // sessionStorage: survives a reload, ends with the tab
const sessionRole = () => (sessionStorage.getItem(ADMIN_SESSION) ? 'Admin' : 'Customer');

function loadState() {
  const ensureDiscounts = (games) => games.map((g) => withReqs({
    ...g,
    discount: typeof g.discount === 'number' ? g.discount : Math.floor(Math.random() * 21),
  }));
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    // Accept any saved catalog size: admins can add or delete games.
    if (raw && Array.isArray(raw.games) && Array.isArray(raw.orders)) {
      // Add built-in games released since this save (the first catalog ended at id 50).
      // Comparing ids, not presence, keeps games an admin deleted from coming back.
      const seen = raw.catalogMax ?? 50;
      const owned = new Set(raw.games.map(steamId).filter(Boolean));
      raw.games.push(...structuredClone(DEFAULT_GAMES.filter((g) => g.id > seen && !owned.has(steamId(g)))));
      raw.catalogMax = Math.max(seen, CATALOG_MAX);
      raw.games = ensureDiscounts(raw.games);
      if (Array.isArray(raw.employees)) {
        const employee = raw.employees.find((e) => e?.id === 4 && e.name === 'Maya Chen');
        if (employee) employee.name = DEFAULT_EMPLOYEES.find((e) => e.id === 4).name;
      }
      // Older saves have the sample Processing order without payment details.
      const sample = raw.orders.find((o) => o.id === 'ORD-4820' && o.customer === 'Ashwani' && o.status === 'Processing' && !o.paymentRef);
      if (sample) Object.assign(sample, SAMPLE_PAYMENT, { keys: [] });
      raw.role = sessionRole(); // a saved role never grants admin access
      return raw;
    }
  } catch { }
  return {
    role: sessionRole(),
    catalogMax: CATALOG_MAX,
    games: ensureDiscounts(structuredClone(DEFAULT_GAMES)),
    employees: structuredClone(DEFAULT_EMPLOYEES),
    orders: structuredClone(DEFAULT_ORDERS),
    inventoryLogs: structuredClone(DEFAULT_INVENTORY_LOGS),
    soldKeysTotal: 200,
    cart: {},
    wishlist: [4, 6],
    notifications: [
      `Winter Sale is live! Random 0–20% discounts on all ${DEFAULT_GAMES.length} games.`,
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
let lastOrder = null; // id of the order shown on the success page
let payingId = null;
let qrLoading = false;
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
  if (state.role !== 'Admin') return ['storefront', 'cart', 'orders', 'login'];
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
  if (!allowed.includes(view) && !['cart', 'checkout', 'payment', 'success'].includes(view)) {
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
          ${allowed.filter((k) => k !== 'login').map((k) => {
    const [ic, label] = NAV_DEF[k];
    const needKey = k === 'orders' && state.role === 'Admin' ? state.orders.filter((o) => o.status === 'Processing').length : 0;
    const badge = k === 'cart' && cCount ? `<span class="nav-badge">${cCount}</span>` : needKey ? `<span class="nav-badge">${needKey}<span class="sr-only"> paid, need a key</span></span>` : '';
    return `<button type="button" class="nav-item ${view === k ? 'active' : ''}" data-nav="${k}" ${view === k ? 'aria-current="page"' : ''}><i class="fa-solid ${ic}" aria-hidden="true"></i><span>${label}</span>${badge}</button>`;
  }).join('')}
        </nav>

        <div class="role-box">
          ${state.role === 'Admin'
    ? '<p class="role-title">Logged in as Admin</p><button type="button" class="btn btn-sm btn-block" data-logout><i class="fa-solid fa-right-from-bracket" aria-hidden="true"></i> Log out</button>'
    : '<p class="role-title">Store staff</p><button type="button" class="btn btn-sm btn-block" data-nav="login"><i class="fa-solid fa-lock" aria-hidden="true"></i> Admin login</button>'}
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

          <div class="menu-wrap browse-wrap">
            <button type="button" class="btn btn-ghost menu-trigger" id="browse-btn" aria-haspopup="menu" aria-expanded="false" aria-controls="browse-menu">
              <i class="fa-solid fa-table-cells-large" aria-hidden="true"></i><span class="menu-label">Browse</span><i class="fa-solid fa-chevron-down menu-chevron" aria-hidden="true"></i>
            </button>
            <div class="menu menu-start" id="browse-menu" role="menu" aria-labelledby="browse-btn">
              <div class="menu-heading" role="presentation">Genres</div>
              ${GENRES.map((x) => `<button type="button" role="menuitem" tabindex="-1" data-browse-genre="${x}"><i class="fa-solid ${GENRE_ICONS[x]}" aria-hidden="true"></i>${x}</button>`).join('')}
              <div class="menu-sep" role="separator"></div>
              <div class="menu-heading" role="presentation">Platforms</div>
              ${PLATFORMS.map((x) => `<button type="button" role="menuitem" tabindex="-1" data-browse-plat="${x}">${x}</button>`).join('')}
              <div class="menu-sep" role="separator"></div>
              <button type="button" role="menuitem" tabindex="-1" data-browse-all>All games</button>
            </div>
          </div>

          <div class="top-right">
            <button type="button" class="icon-btn" data-nav="cart" aria-label="Cart, ${cCount} item${cCount === 1 ? '' : 's'}">
              <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>
              <span class="badge-count" id="cart-badge" ${cCount ? '' : 'hidden'}>${cCount}</span>
            </button>
            <button type="button" class="icon-btn" id="notif-btn" aria-label="Notifications" aria-expanded="${showNotifs}" aria-haspopup="true">
              <i class="fa-solid fa-bell" aria-hidden="true"></i>
              ${state.notifications.length ? `<span class="badge-count alt">${state.notifications.length}</span>` : ''}
            </button>
            <div class="menu-wrap">
              <button type="button" class="avatar-btn menu-trigger" id="account-btn" aria-haspopup="menu" aria-expanded="false" aria-controls="account-menu" aria-label="Account menu (${esc(state.role)})">
                <span class="avatar" aria-hidden="true">${esc(state.role[0])}</span>
                <span class="avatar-name">${esc(state.role)}</span>
                <i class="fa-solid fa-chevron-down menu-chevron" aria-hidden="true"></i>
              </button>
              <div class="menu menu-end" id="account-menu" role="menu" aria-labelledby="account-btn">
                <div class="menu-heading" role="presentation">${state.role === 'Admin' ? 'Logged in as Admin' : 'Browsing as Customer'}</div>
                <button type="button" role="menuitem" tabindex="-1" data-nav="orders"><i class="fa-solid fa-receipt" aria-hidden="true"></i>${state.role === 'Admin' ? 'Orders' : 'My orders'}</button>
                ${state.role === 'Admin' ? `
                <button type="button" role="menuitem" tabindex="-1" data-nav="settings"><i class="fa-solid fa-gear" aria-hidden="true"></i>Settings</button>
                <button type="button" role="menuitem" tabindex="-1" data-logout><i class="fa-solid fa-right-from-bracket" aria-hidden="true"></i>Log out</button>` : `
                <button type="button" role="menuitem" tabindex="-1" data-nav="login"><i class="fa-solid fa-lock" aria-hidden="true"></i>Admin login</button>`}
              </div>
            </div>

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
  if (view === 'payment') return viewPayment();
  if (view === 'success') return viewSuccess();
  if (view === 'employees') return viewEmployees();
  if (view === 'games') return viewManageGames();
  if (view === 'inventory') return viewInventory();
  if (view === 'orders') return viewOrders();
  if (view === 'reports') return viewReports();
  if (view === 'settings') return viewSettings();
  if (view === 'login') return viewLogin();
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
  heroIndex %= feats.length;
  // All slides are rendered stacked so switching is a class toggle (a crossfade), never a re-render.
  return `
    <section class="hero ${heroAutoplay() ? 'is-playing' : ''}" id="hero" aria-roledescription="carousel" aria-label="Featured games" ${rv('hero')}>
      <div class="hero-main">
        <div class="hero-media" aria-hidden="true">
          ${feats.map((f, i) => `<img class="hero-bg ${i === heroIndex ? 'is-active' : ''}" src="${esc(heroImg(f))}" data-fallback="${esc(f.image)}" alt="" decoding="async" ${i === heroIndex ? 'fetchpriority="high"' : ''}>`).join('')}
        </div>
        <div class="hero-slides" id="hero-slides" aria-live="off">
          ${feats.map((f, i) => `
            <div class="hero-content hero-slide ${i === heroIndex ? 'is-active' : ''}" id="hero-slide-${i}" role="tabpanel" aria-roledescription="slide" aria-label="${i + 1} of ${feats.length}: ${esc(f.title)}" ${i === heroIndex ? '' : 'inert'}>
              <span class="eyebrow">Featured · ${esc(f.genre)}</span>
              <h1 class="hero-title">${esc(f.title)}</h1>
              <p class="hero-desc">${esc(f.description)}</p>
              <div class="hero-meta">
                <span><i class="fa-solid fa-star" aria-hidden="true"></i> ${f.rating}</span>
                <span>${esc(f.platform)} · ${esc(f.launcher)}</span>
                <span>${f.salesCount.toLocaleString()} sold</span>
              </div>
              <div class="hero-actions">
                ${priceBlock(f, 'price-lg')}
                <button type="button" class="btn btn-primary btn-lg magnetic" data-add="${f.id}"><i class="fa-solid fa-cart-plus" aria-hidden="true"></i> Add to cart</button>
                <button type="button" class="btn btn-lg" data-detail="${f.id}">View details</button>
              </div>
            </div>`).join('')}
        </div>
        <div class="hero-controls">
          <button type="button" class="hero-ctl" data-hero-step="-1" aria-label="Previous featured game"><i class="fa-solid fa-chevron-left" aria-hidden="true"></i></button>
          ${heroAutoplay() ? `<button type="button" class="hero-ctl" id="hero-pause" aria-label="${heroUserPaused ? 'Play' : 'Pause'} slideshow"><i class="fa-solid ${heroUserPaused ? 'fa-play' : 'fa-pause'}" aria-hidden="true"></i></button>` : ''}
          <button type="button" class="hero-ctl" data-hero-step="1" aria-label="Next featured game"><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>
        </div>
      </div>
      <div class="hero-rail" role="tablist" aria-label="Choose featured game">
        ${feats.map((f, i) => `
          <button type="button" class="hero-thumb ${i === heroIndex ? 'active' : ''}" data-hero="${i}" role="tab" aria-selected="${i === heroIndex}" aria-controls="hero-slide-${i}">
            ${coverImg(f, 'hero-thumb-img', false)}
            <span class="hero-thumb-title">${esc(f.title)}</span>
            <span class="hero-progress" aria-hidden="true"></span>
          </button>
        `).join('')}
      </div>
    </section>

    <div class="sale-strip" ${rv('sale')}>
      <span class="sale-strip-label"><i class="fa-solid fa-snowflake" aria-hidden="true"></i> <b>Winter Sale</b> — up to 20% off, applied automatically at checkout</span>
      <span class="sale-strip-timer"><i class="fa-regular fa-clock" aria-hidden="true"></i> Ends in <b id="winter-countdown">${winterCountdownText()}</b></span>
    </div>

    <section aria-labelledby="genres-heading" class="section" ${rv('genres')}>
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

    <div class="view-head" id="catalog" ${rv('catalog-head')}>
      <div>
        <h2 class="catalog-title">${searchQ.trim() ? `Results for “${esc(searchQ.trim())}”` : 'All games'}</h2>
        <p class="view-sub">Verified digital keys, sent once your payment is confirmed.</p>
      </div>
      <div class="sort-control">
        <label for="sort-select">Sort by</label>
        <select id="sort-select" class="input">
          ${VALID_SORTS.map((s) => `<option value="${s}" ${sortBy === s ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
      </div>
    </div>

    <div class="store-layout" ${rv('catalog')}>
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
            <p>Find your next game in the store.</p>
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
        <p class="fine-print"><i class="fa-solid fa-key" aria-hidden="true"></i> After you pay, the store checks the payment and sends your keys to Orders.</p>
      </div>
    </div>
  `;
}

/* ---------------- Screen 4: Payment with eSewa / Khalti / Card ---------------- */
function qrSvg(text) {
  const m = qrMatrix(text); // qr.js
  const size = m.length + 8; // scanners need a 4-module white border
  const d = m.flatMap((row, y) => row.map((dark, x) => (dark ? `M${x + 4} ${y + 4}h1v1h-1z` : ''))).join('');
  return `<svg width="220" height="220" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges" aria-hidden="true"><path fill="#000" d="${d}"/></svg>`;
}

const CHECKOUT_STEPS = ['Cart', 'Checkout', 'Payment', 'Keys'];
const checkoutSteps = (current) => `
    <ol class="steps" aria-label="Checkout progress">
      ${CHECKOUT_STEPS.map((s, i) => `<li ${i < current ? 'class="done"' : i === current ? 'class="current" aria-current="step"' : ''}>${s}</li>`).join('')}
    </ol>`;

const payMethodPicker = (selected) => `
      <fieldset class="panel pay-methods">
        <legend class="panel-title">Payment method</legend>
        <label class="pay-radio">
          <div style="display:flex;align-items:center;gap:10px">
            <input type="radio" name="paymethod" value="eSewa" ${selected === 'eSewa' ? 'checked' : ''}>
            <div><b>eSewa</b><div class="muted" style="font-size:12px">Pay from your eSewa wallet</div></div>
          </div>
          <span class="pill ok">eSewa</span>
        </label>

        <label class="pay-radio">
          <div style="display:flex;align-items:center;gap:10px">
            <input type="radio" name="paymethod" value="Khalti" ${selected === 'Khalti' ? 'checked' : ''}>
            <div><b>Khalti</b><div class="muted" style="font-size:12px">Pay from your Khalti wallet</div></div>
          </div>
          <span class="pill purple">Khalti</span>
        </label>

        <label class="pay-radio">
          <div style="display:flex;align-items:center;gap:10px">
            <input type="radio" name="paymethod" value="Card" ${selected === 'Card' ? 'checked' : ''}>
            <div><b>Card Payment</b><div class="muted" style="font-size:12px">Visa, Mastercard, or RuPay</div></div>
          </div>
          <span class="pill neutral">Card</span>
        </label>
      </fieldset>
`;

function viewCheckout() {
  const items = Object.entries(state.cart)
    .map(([id, qty]) => ({ game: state.games.find((g) => g.id === Number(id)), qty: Number(qty) }))
    .filter((x) => x.game && x.qty > 0);
  if (!items.length) return viewCart();

  const total = Math.round(items.reduce((s, x) => s + salePrice(x.game) * x.qty, 0) * 100) / 100;

  return `
    ${checkoutSteps(1)}
    <div class="view-head">
      <div>
        <h1>Checkout</h1>
        <p class="view-sub">Choose how to pay. The store sends your keys after it has checked the payment.</p>
      </div>
      <button type="button" class="btn" data-nav="cart"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Back to cart</button>
    </div>

    <div class="split-main">
      ${payMethodPicker(payMethod)}
      <div class="panel">
        <h2 class="panel-title">Order summary</h2>
        <ul class="plain-list">
          ${items.map((x) => `<li><span>${esc(x.game.title)} × ${x.qty}</span><span class="mono">${cash(salePrice(x.game) * x.qty)}</span></li>`).join('')}
          <li><b>Total</b><b class="mono">${cash(total)}</b></li>
        </ul>
        <button type="button" class="btn btn-primary btn-lg btn-block" id="place-order" style="margin-top:16px">Continue to ${esc(payMethod)} payment</button>
      </div>
    </div>
  `;
}

/* ---------------- Screen 4b: Simulated payment gateway ---------------- */
// Card numbers the simulated gateway understands. Anything else is refused, so real cards never "work".
const TEST_CARDS = { 4242424242424242: 'approved', 4000000000000002: 'declined' };
const findOrder = (id) => state.orders.find((o) => o.id === id);
const canPay = (o) => o?.status === 'Pending' && o.customer === state.role;
// Admins see every order; customers only the ones they placed.
const canSee = (o) => !!o && (state.role === 'Admin' || o.customer === state.role);

function viewPayment() {
  const o = findOrder(payingId);
  if (o && o.status !== 'Pending') { lastOrder = o.id; return viewSuccess(); } // another tab saw the payment first
  if (!canPay(o)) return viewOrders();
  const wallet = o.method === 'Card' ? '' : o.method;
  return `
    ${checkoutSteps(2)}
    <div class="view-head">
      <div>
        <h1>Pay for order #${esc(o.id)}</h1>
        <p class="view-sub">${o.items.map((i) => `${esc(i.title)} × ${i.qty}`).join(', ')} · Total <b class="mono">${cash(o.amount)}</b></p>
      </div>
      <button type="button" class="btn" id="cancel-pay">Cancel payment</button>
    </div>
    ${o.paymentNote ? `<p class="notice notice-error" role="alert"><i class="fa-solid fa-circle-exclamation" aria-hidden="true"></i> ${esc(o.paymentNote)}</p>` : ''}

    <div class="split-main">
      ${payMethodPicker(o.method)}
      <div>
        ${wallet ? `
          <div class="qr-card">
            <div class="qr-head ${wallet === 'eSewa' ? 'esewa' : 'khalti'}">${wallet} · simulated payment</div>
            ${o.pay ? `
              <div class="qr-box" role="img" aria-label="Payment QR code for order ${esc(o.id)}">${qrSvg(o.pay.url)}</div>
              <p class="qr-wait" role="status"><i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Waiting for payment…</p>
              <p class="qr-text">Scan with your phone camera and pay <b class="mono">${cash(o.amount)}</b> in the demo wallet. Your phone must be on the same Wi-Fi as this computer. Valid until ${new Date(o.pay.expiresAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.</p>
              <a class="qr-link" href="${esc(o.pay.url)}" target="_blank" rel="noopener">Can't scan? Open the wallet page</a>
            ` : qrLoading ? '<p class="qr-wait" role="status"><i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Creating QR code…</p>' : `
              <p class="qr-text">Pay <b class="mono">${cash(o.amount)}</b> by scanning a new QR code. This is a demo, so no real money is taken.</p>
              <button type="button" class="btn btn-primary btn-lg btn-block" id="new-qr">Get a new QR code</button>
            `}
          </div>
        ` : `
          <form class="panel" id="card-pay-form" novalidate>
            <h2 class="panel-title">Card details</h2>
            <p class="notice"><i class="fa-solid fa-circle-info" aria-hidden="true"></i> <span>Simulated payment. Never enter a real card. Use <b class="mono">4242 4242 4242 4242</b> to approve or <b class="mono">4000 0000 0000 0002</b> to decline, with any future date and CVC.</span></p>
            <div class="field"><label for="cc-num">Card number</label><input id="cc-num" class="input" required inputmode="numeric" autocomplete="off" placeholder="4242 4242 4242 4242" maxlength="23" pattern="[0-9 ]{12,23}"></div>
            <div class="formgrid">
              <div class="field"><label for="cc-exp">Expiry (MM/YY)</label><input id="cc-exp" class="input" required inputmode="numeric" autocomplete="off" placeholder="12/28" maxlength="5" pattern="(0[1-9]|1[0-2])/[0-9]{2}"></div>
              <div class="field"><label for="cc-cvc">CVC</label><input id="cc-cvc" class="input" required inputmode="numeric" autocomplete="off" placeholder="123" maxlength="4" pattern="[0-9]{3,4}"></div>
            </div>
            <p class="form-error" id="card-error" role="alert" hidden></p>
            <button class="btn btn-primary btn-lg btn-block">Pay ${cash(o.amount)}</button>
          </form>
        `}
      </div>
    </div>
  `;
}

/* ---------------- Screen 5: Receive Activation Keys ---------------- */
const AWAITING_KEY = 'The store is checking your payment. Your keys will appear in Orders once they are sent.';
function viewSuccess() {
  const o = findOrder(lastOrder);
  if (!canSee(o) || o.status === 'Pending') return viewOrders();
  const sent = o.status === 'Completed';
  return `
    ${checkoutSteps(3)}
    <div class="split-main">
      <div class="success-banner">
        <div class="success-check" aria-hidden="true"><i class="fa-solid fa-check"></i></div>
        <h1>${sent ? 'Your keys are ready' : 'Payment received'}</h1>
        <p>Order <b>#${esc(o.id)}</b> was paid via <b>${esc(o.method)}</b> · ${cash(o.amount)}.<br>Payment reference <b class="mono">${esc(o.paymentRef)}</b></p>
        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap">
          <button type="button" class="btn btn-primary" data-nav="orders"><i class="fa-solid fa-receipt"></i> View my orders</button>
          <button type="button" class="btn" data-nav="storefront">Back to Storefront</button>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <h2 class="panel-title"><i class="fa-solid fa-key text-accent" aria-hidden="true"></i> Your keys</h2>
          ${o.keys.length > 1 ? `<button type="button" class="btn btn-sm" data-copy="${esc(o.keys.map((k) => `${k.title}: ${k.code}`).join('\n'))}" data-copy-label="Copy all"><i class="fa-regular fa-copy" aria-hidden="true"></i> Copy all</button>` : ''}
        </div>
        ${sent ? '' : `<p class="muted" role="status">${AWAITING_KEY}</p>`}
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
// Processing always means paid, with the key still to be sent.
const statusLabel = (s) => (s !== 'Processing' ? s : state.role === 'Admin' ? 'Paid, needs key' : 'Paid, awaiting key');

function viewOrders() {
  const isAdmin = state.role === 'Admin';
  const list = state.orders.filter((o) => canSee(o) && (orderStatusTab === 'All' || o.status === orderStatusTab)
    && (orderMethodFilter === 'All' || o.method === orderMethodFilter));

  return `
    <div class="view-head">
      <div>
        <h1>${isAdmin ? 'Orders &amp; Payments' : 'My orders'}</h1>
        <p class="view-sub">${isAdmin ? 'Check each payment, then send the key to the customer.' : 'Your purchases and activation keys.'}</p>
      </div>
      <select class="input" style="width:auto" id="order-method-filter">
        ${['All', 'eSewa', 'Khalti', 'Card'].map((m) => `<option value="${m}" ${orderMethodFilter === m ? 'selected' : ''}>Method: ${m}</option>`).join('')}
      </select>
    </div>

    <div class="pills-row" style="margin-bottom:18px">
      ${['All', 'Pending', 'Processing', 'Completed'].map((s) => `<button type="button" class="sort-pill ${orderStatusTab === s ? 'active' : ''}" data-order-tab="${s}">${statusLabel(s)}</button>`).join('')}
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
              <td><span class="pill ${o.status === 'Completed' ? 'ok' : o.status === 'Processing' ? 'purple' : 'warn'}">${esc(statusLabel(o.status))}</span></td>
              <td class="mono" style="color:var(--emerald)">${cash(o.amount)}</td>
              <td style="text-align:right;white-space:nowrap">${canPay(o) ? `<button type="button" class="btn btn-primary btn-sm" data-pay-order="${esc(o.id)}">Pay now</button> ` : ''}<button type="button" class="btn btn-sm ${isAdmin && o.status === 'Processing' ? 'btn-primary' : ''}" data-view-order="${esc(o.id)}">${isAdmin && o.status === 'Processing' ? 'Check payment' : 'View'}</button></td>
            </tr>
          `).join('') : `<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:30px">${state.orders.some(canSee) ? 'No orders match this filter.' : 'No orders yet. Games you buy will appear here.'}</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
}

/* ---------------- Screen 10: Reports & Analytics ---------------- */
function viewReports() {
  const paid = state.orders.filter((o) => ['Processing', 'Completed'].includes(o.status));
  const revenue = paid.reduce((s, o) => s + Number(o.amount || 0), 0);
  const avg = paid.length ? revenue / paid.length : 0;
  const lowStock = state.games.filter((g) => g.stock < 10).sort((a, b) => a.stock - b.stock);
  const top = [...state.games].sort((a, b) => b.salesCount - a.salesCount).slice(0, 8);
  const maxSales = Math.max(1, ...top.map((g) => g.salesCount));
  const byMethod = {};
  for (const o of paid) byMethod[o.method] = (byMethod[o.method] || 0) + Number(o.amount || 0);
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
      ${kpi('Revenue (paid)', cash(revenue), 'fa-dollar-sign')}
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
        ${Object.keys(byMethod).length ? Object.entries(byMethod).sort((a, b) => b[1] - a[1]).map(([m, v]) => bar(m, v, maxMethod, cash(v))).join('') : '<p class="muted">No paid orders yet.</p>'}
        <h2 class="panel-title" style="margin-top:24px">Low stock (under 10 keys)</h2>
        ${lowStock.length ? `<ul class="plain-list">${lowStock.map((g) => `<li><span>${esc(g.title)}</span><span class="pill ${g.stock ? 'warn' : 'bad'}">${g.stock} left</span></li>`).join('')}</ul>` : '<p class="muted">All titles have healthy stock.</p>'}
      </div>
    </div>
  `;
}


function viewLogin() {
  return `
    <form class="panel login-panel" id="login-form" novalidate>
      <h1>Admin login</h1>
      <p class="view-sub">For store staff. Customers can shop without an account.</p>
      <div class="field"><label for="login-user">Username</label><input id="login-user" class="input" autocomplete="username" autocapitalize="none" spellcheck="false" aria-describedby="login-error"></div>
      <div class="field"><label for="login-pass">Password</label><input id="login-pass" class="input" type="password" autocomplete="current-password" aria-describedby="login-error"></div>
      <p class="form-error" id="login-error" role="alert" hidden></p>
      <button class="btn btn-primary btn-lg btn-block">Log in</button>
    </form>
  `;
}

function viewSettings() {
  return `
    <div class="view-head">
      <div><h1>Settings</h1><p class="view-sub">Manage local demo state and preferences.</p></div>
    </div>
    <div class="panel" style="max-width:520px">
      <h2 style="margin:0 0 10px">Demo Storefront State</h2>
      <p class="muted" style="margin:0 0 16px">All games, orders, inventory logs, and employees are persisted locally in your browser.</p>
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

const SPEC_FIELDS = [['os', 'OS'], ['processor', 'Processor'], ['memory', 'Memory'], ['graphics', 'Graphics'], ['storage', 'Storage']];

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
        <h4 class="detail-sub">PC system requirements</h4>
        ${g.platform !== 'PC' ? `<p class="spec-note">This key is for ${esc(g.platform)}. Requirements below are for the PC release.</p>` : ''}
        <div class="spec-cols">
          ${[['minimum', 'Minimum'], ['recommended', 'Recommended']].map(([tier, label]) => `
            <section class="spec-col" aria-labelledby="spec-${tier}">
              <h5 class="spec-tier" id="spec-${tier}">${label}</h5>
              ${specs[tier] && Object.keys(specs[tier]).length ? `
                <dl class="spec-list">
                  ${SPEC_FIELDS.map(([k, name]) => `<div><dt>${name}</dt><dd>${esc(specs[tier][k] || 'Not listed')}</dd></div>`).join('')}
                </dl>` : '<p class="spec-empty">Not listed by the publisher.</p>'}
            </section>`).join('')}
        </div>
      </div>
      <aside class="buy-box">
        ${priceBlock(g, 'price-lg')}
        ${g.discount > 0 ? `<p class="save-note">You save ${cash(g.price - salePrice(g))} in the Winter Sale</p>` : ''}
        <p class="stock-note ${g.stock < 10 ? 'low' : ''}">${g.stock > 0 ? `<i class="fa-solid fa-circle-check" aria-hidden="true"></i> ${g.stock} keys in stock` : 'Sold out'}</p>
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

// Step 1: save an unpaid order. No keys are created and no stock is taken here.
function placeOrder(method) {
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

  const order = {
    id: 'ORD-' + (Math.max(4821, ...state.orders.map((o) => Number(String(o.id).split('-')[1]) || 0)) + 1),
    date: timeNow(),
    customer: state.role,
    method,
    status: 'Pending',
    amount: Math.round(entries.reduce((s, x) => s + salePrice(x.game) * x.qty, 0) * 100) / 100,
    items: entries.map((x) => ({ gameId: x.game.id, title: x.game.title, launcher: x.game.launcher, price: x.game.price, qty: x.qty })),
    keys: [],
  };
  state.orders.unshift(order);
  state.cart = {};
  saveState();
  openPayment(order.id);
}

function openPayment(id) {
  payingId = id;
  view = 'payment';
  render();
  window.scrollTo(0, 0);
  startQr(id);
}

// Step 2: take the payment. Wallet results come from server.js; card results from TEST_CARDS.
async function payApi(path, body) {
  const res = await fetch('api/demo-pay' + path, {
    cache: 'no-store',
    signal: AbortSignal.timeout(8000),
    ...(body && { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
  });
  if (path && res.status === 404) return { status: 'expired' }; // the server restarted and forgot it
  if (!res.ok) throw new Error(`Payment server answered ${res.status}`);
  return res.json();
}

const shortItem = (order) => order.items.find((i) => !(state.games.find((g) => g.id === i.gameId)?.stock >= i.qty));

// Returns false, with a note for the customer, when the order can't be supplied any more.
function checkStock(order) {
  const short = shortItem(order);
  if (short) order.paymentNote = `${short.title} no longer has enough keys in stock, so no payment was taken.`;
  else delete order.paymentNote;
  saveState();
  return !short;
}

async function startQr(id) {
  const order = findOrder(id);
  if (!canPay(order) || order.method === 'Card' || order.pay) return;
  if (!checkStock(order)) return render();
  const { method } = order;
  qrLoading = true;
  render();
  try {
    const { token, url, expiresAt } = await payApi('', { orderId: id, amount: order.amount, method });
    const now = findOrder(id);
    if (canPay(now) && !now.pay && now.method === method) now.pay = { token, url, expiresAt };
    else payApi(`/${token}/cancel`, {}).catch(() => {}); // the customer moved on; an unseen code just expires
  } catch {
    const now = findOrder(id);
    if (canPay(now) && now.method === method) now.paymentNote = 'QR payment could not start because the store server is not reachable. Start it with "node server.js", or pay with the test card.';
  }
  qrLoading = false;
  saveState();
  if (view === 'payment') refresh();
}

// Voids a live QR code so an order can't be paid twice. False means the order was paid or the code is still live.
async function releaseQr(id) {
  const pay = findOrder(id)?.pay;
  if (!pay) return true;
  try {
    applyPayment(id, pay.token, await payApi(`/${pay.token}/cancel`, {}));
  } catch {
    toast('Could not cancel the QR code. Check that the store server is running.', true);
    return false;
  }
  return canPay(findOrder(id));
}

async function switchMethod(id, method) {
  if (!(await releaseQr(id))) return render();
  const order = findOrder(id);
  order.method = method;
  delete order.paymentNote;
  saveState();
  render();
  startQr(id);
}

async function cancelPayment(id) {
  if (!(await releaseQr(id))) return;
  findOrder(id).paymentNote = 'Payment was cancelled.';
  saveState();
  view = 'orders';
  render();
  toast(`Payment cancelled. Order #${id} is still pending.`, true);
}

function applyPayment(id, token, result) {
  const order = findOrder(id);
  if (order?.status !== 'Pending' || order.pay?.token !== token || result.status === 'waiting') return;
  delete order.pay;
  if (result.status === 'paid') return markPaid(order, result.reference);
  if (result.status === 'failed') order.paymentNote = `Payment failed. ${result.reason} No money was taken.`;
  if (result.status === 'expired') order.paymentNote = 'The QR code expired before it was paid.';
  saveState();
  refresh();
}

function payByCard(id, result) {
  const order = findOrder(id);
  if (!canPay(order)) return;
  if (!checkStock(order)) return render();
  if (result === 'approved') return markPaid(order, 'TC-' + Math.random().toString(16).slice(2, 10).toUpperCase().padEnd(8, '0'));
  order.paymentNote = 'The card was declined. No money was taken. Try again or choose another method.';
  saveState();
  render();
}

const timeNow = () => new Date().toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });

// Takes the keys out of stock once per paid order. False when stock ran out while the customer was paying.
function reserveStock(order) {
  if (order.reserved) return true;
  if (shortItem(order)) return false;
  let count = 0;
  for (const i of order.items) {
    const game = state.games.find((g) => g.id === i.gameId);
    game.stock -= i.qty;
    game.salesCount += i.qty;
    count += i.qty;
  }
  order.reserved = true;
  state.soldKeysTotal += count;
  state.inventoryLogs.unshift({ id: Date.now(), type: 'sale', delta: `-${count}`, label: `Order #${order.id} (${order.method})`, time: 'Just now' });
  return true;
}

// Step 3: the order is paid. Keys are not created until an admin sends them.
function markPaid(order, reference) {
  Object.assign(order, { status: 'Processing', paymentRef: reference, paidAt: timeNow() });
  delete order.paymentNote;
  reserveStock(order);
  state.notifications.unshift(`Order #${order.id} paid via ${order.method} (${cash(order.amount)}). Waiting for the key to be sent.`);
  saveState();
  if (view === 'payment' && payingId === order.id) {
    lastOrder = order.id;
    view = 'success';
    render();
    window.scrollTo(0, 0);
  } else {
    refresh();
    toast(`Order #${order.id} has been paid`);
  }
}

// Step 4: an admin has checked the payment. This is the only place keys are issued.
// shortcut: the admin check runs in this browser; real sales need server.js to enforce it.
function sendKey(id) {
  const order = findOrder(id);
  if (state.role !== 'Admin' || order?.status !== 'Processing' || !order.paymentRef) return false;
  if (!reserveStock(order)) {
    toast(`Not enough keys for ${shortItem(order).title}. Restock it in Inventory first.`, true);
    return false;
  }
  order.keys = order.items.flatMap((i) => Array.from({ length: i.qty }, () => ({ title: i.title, launcher: i.launcher, code: genKey(i.title) })));
  order.status = 'Completed';
  const what = order.keys.length === 1 ? 'key' : 'keys';
  state.notifications.unshift(`Order #${id}: ${what} sent.`);
  saveState();
  render();
  toast(`Order #${id} completed. The customer can now see the ${what}.`);
  return true;
}

// Re-render after a background change, unless that would wipe a half-filled form.
function refresh() {
  if (!$('form:not(#search-form) input', app)) render();
}

// Ask the server about every QR code still waiting, whichever page is open.
let polling = false;
setInterval(async () => {
  if (polling) return;
  polling = true;
  for (const { id, pay } of state.orders.filter((o) => o.status === 'Pending' && o.pay)) {
    try {
      applyPayment(id, pay.token, await payApi(`/${pay.token}`));
    } catch {
      // Offline: keep waiting, but not long after the code has run out.
      if (Date.now() > pay.expiresAt + 30000) applyPayment(id, pay.token, { status: 'expired' });
    }
  }
  polling = false;
}, 1500);

// Keep a customer tab and an admin tab in step.
window.addEventListener('storage', (e) => {
  if (e.key !== STORAGE_KEY || !e.newValue) return;
  state = loadState();
  refresh();
});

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

  $$('[data-logout]').forEach((b) => { b.onclick = logout; });
  $('#login-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = $('#login-user');
    const pass = $('#login-pass');
    const err = $('#login-error');
    if (user.value.trim().toLowerCase() === DEMO_ADMIN.username && pass.value === DEMO_ADMIN.password) return login();
    err.textContent = user.value.trim() && pass.value ? 'Wrong username or password.' : 'Enter your username and password.';
    err.hidden = false;
    pass.value = '';
    (user.value.trim() ? pass : user).focus();
  });
  const browse = (genres, plats) => {
    selectedGenres = genres; selectedPlatforms = plats; selectedTags = []; searchQ = ''; onlyWishlist = false;
    view = 'storefront'; render();
    $('#catalog')?.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  };
  $$('[data-browse-genre]').forEach((b) => { b.onclick = () => browse([b.dataset.browseGenre], []); });
  $$('[data-browse-plat]').forEach((b) => { b.onclick = () => browse([], [b.dataset.browsePlat]); });
  $('[data-browse-all]').onclick = () => browse([], []);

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
  $$('[data-hero]').forEach((b) => { b.onclick = (e) => setHero(Number(b.dataset.hero), e.detail === 0); });
  $$('[data-hero-step]').forEach((b) => { b.onclick = (e) => setHero(heroIndex + Number(b.dataset.heroStep), e.detail === 0); });
  const hp = $('#hero-pause');
  if (hp) hp.onclick = () => { heroUserPaused = !heroUserPaused; hp.setAttribute('aria-label', `${heroUserPaused ? 'Play' : 'Pause'} slideshow`); hp.querySelector('i').className = `fa-solid ${heroUserPaused ? 'fa-play' : 'fa-pause'}`; syncHeroPause(); };
  syncHeroPause();
  observeReveals();
  onScrollFrame();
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
    r.onchange = () => {
      payMethod = r.value;
      if (view === 'payment') switchMethod(payingId, r.value);
      else render();
    };
  });
  $('#place-order')?.addEventListener('click', () => placeOrder(payMethod));
  $$('[data-pay-order]').forEach((b) => { b.onclick = () => openPayment(b.dataset.payOrder); });
  $('#cancel-pay')?.addEventListener('click', () => cancelPayment(payingId));
  $('#new-qr')?.addEventListener('click', () => startQr(payingId));
  $('#card-pay-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const err = $('#card-error');
    $$('input', e.target).forEach((i) => i.removeAttribute('aria-invalid'));
    const fail = (input, msg) => {
      err.textContent = msg;
      err.hidden = false;
      input.setAttribute('aria-invalid', 'true');
      input.focus();
    };
    const bad = $$('input', e.target).find((i) => !i.checkValidity());
    if (bad) return fail(bad, `Please enter a valid ${bad.labels[0].textContent.toLowerCase()}.`);
    const [mm, yy] = $('#cc-exp').value.split('/').map(Number);
    if (new Date(2000 + yy, mm, 1) <= new Date()) return fail($('#cc-exp'), 'This card has expired. Enter a future date.');
    const result = TEST_CARDS[$('#cc-num').value.replace(/\s/g, '')];
    if (!result) return fail($('#cc-num'), 'Only the two test card numbers above work here.');
    payByCard(payingId, result);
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
      const o = findOrder(b.dataset.viewOrder);
      if (!canSee(o)) return;
      const toSend = state.role === 'Admin' && o.status === 'Processing';
      const box = openModal(`Order #${o.id}`, `
        <ul class="plain-list" style="margin-bottom:16px">
          ${[
    ['Status', statusLabel(o.status)],
    ['Customer', o.customer],
    ['Ordered', o.date],
    ['Items', o.items.map((i) => `${i.title} × ${i.qty}`).join(', ')],
    ['Amount', cash(o.amount)],
    ['Payment method', o.method],
    ...(o.status === 'Pending' ? [] : [['Payment reference', o.paymentRef || 'Not recorded'], ['Paid at', o.paidAt || 'Not recorded']]),
  ].map(([k, v]) => `<li><span class="muted">${k}</span><b style="text-align:right">${esc(v)}</b></li>`).join('')}
        </ul>
        ${o.status === 'Completed' ? o.keys.map((k) => `
          <div class="key-item">
            <div><b>${esc(k.title)}</b><div class="muted" style="font-size:12px">${esc(k.launcher)} Key</div></div>
            <span class="key-code">${esc(k.code)}</span>
          </div>
        `).join('')
    : toSend ? '<button type="button" class="btn btn-primary btn-lg btn-block" id="send-key"><i class="fa-solid fa-paper-plane" aria-hidden="true"></i> Send key to customer</button>'
      : `<p class="muted">${o.status === 'Pending' ? 'Not paid yet. A key can only be sent after payment.' : AWAITING_KEY}</p>`}
      `);
      if (toSend) $('#send-key', box).onclick = () => { if (sendKey(o.id)) box.remove(); };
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
      g = state.games.find((x) => x.id === g.id) || g; // another tab may have refreshed the state
      Object.assign(g, { ...fd, price: Number(fd.price) });
      if (!g.specs?.minimum || Object.keys(g.specs.minimum).length === 0) { delete g.specs; Object.assign(g, withReqs(g)); }
    } else {
      state.games.unshift({
        id: Date.now(),
        ...fd,
        price: Number(fd.price),
        rating: 4.8,
        stock: 20,
        salesCount: 0,
        description: 'Newly added AAA digital title.',
      });
      state.games[0] = withReqs(state.games[0]); // real specs when the cover is a known Steam app
    }
    saveState();
    box.remove();
    toast('Catalog updated');
    render();
  };
}

function login() {
  sessionStorage.setItem(ADMIN_SESSION, '1');
  state.role = 'Admin';
  saveState();
  view = 'reports';
  render();
  toast('Logged in as Admin');
}

function logout() {
  sessionStorage.removeItem(ADMIN_SESSION);
  state.role = 'Customer';
  lastOrder = null;
  saveState();
  view = 'storefront';
  render();
  window.scrollTo(0, 0);
  toast('Logged out');
}

/* ---------------- Motion & interaction layer ---------------- */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

// Featured slideshow. Advancing is driven by the progress bar's CSS animation ending,
// so pausing (animation-play-state) pauses the timer too and timers can never stack.
let heroUserPaused = false;
const heroPause = { hover: false, focus: false, hidden: document.hidden };
const heroAutoplay = () => !reduceMotion.matches;

function syncHeroPause() {
  const hero = $('#hero');
  if (!hero) return;
  const paused = heroUserPaused || heroPause.hover || heroPause.focus || heroPause.hidden;
  hero.classList.toggle('is-paused', paused);
  hero.classList.toggle('is-playing', heroAutoplay());
  // Announce slide changes only while the user is in control.
  $('#hero-slides')?.setAttribute('aria-live', paused || !heroAutoplay() ? 'polite' : 'off');
}

function setHero(i, instant = false) {
  const hero = $('#hero');
  if (!hero) return;
  const slides = $$('.hero-slide', hero);
  heroIndex = (i + slides.length) % slides.length;
  // Keyboard-driven changes switch instantly (no animation on keyboard actions).
  hero.classList.toggle('instant', instant);
  $$('.hero-bg', hero).forEach((el, n) => el.classList.toggle('is-active', n === heroIndex));
  slides.forEach((el, n) => { el.classList.toggle('is-active', n === heroIndex); el.inert = n !== heroIndex; });
  $$('.hero-thumb', hero).forEach((el, n) => { el.classList.toggle('active', n === heroIndex); el.setAttribute('aria-selected', String(n === heroIndex)); });
  if (instant) requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.remove('instant')));
}

document.addEventListener('animationend', (e) => {
  if (e.animationName === 'hero-progress' && heroAutoplay()) setHero(heroIndex + 1);
});
document.addEventListener('visibilitychange', () => { heroPause.hidden = document.hidden; syncHeroPause(); });
document.addEventListener('pointerover', (e) => {
  if (e.pointerType !== 'mouse') return;
  const over = !!e.target.closest?.('#hero');
  if (over !== heroPause.hover) { heroPause.hover = over; syncHeroPause(); }
});
document.addEventListener('focusin', (e) => {
  heroPause.focus = !!e.target.closest?.('#hero') && e.target.matches(':focus-visible');
  syncHeroPause();
});
document.addEventListener('focusout', (e) => {
  if (!e.relatedTarget || !e.relatedTarget.closest?.('#hero')) { heroPause.focus = false; syncHeroPause(); }
});
reduceMotion.addEventListener('change', () => render());

// Scroll reveal: each section fades up once; remembered so re-renders never re-hide it.
const revealed = new Set();
const rv = (key) => `data-reveal="${key}"${revealed.has(key) ? ' data-revealed' : ''}`;
const revealIO = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
  let n = 0;
  for (const en of entries) {
    if (!en.isIntersecting) continue;
    const el = en.target;
    el.style.transitionDelay = `${[0, 60, 110, 150][Math.min(n++, 3)]}ms`; // sections arriving together cascade
    el.setAttribute('data-revealed', '');
    revealed.add(el.dataset.reveal);
    revealIO.unobserve(el);
  }
}, { rootMargin: '0px 0px -8% 0px' }) : null;
if (revealIO) document.documentElement.classList.add('reveal-ready'); // without IO everything stays visible
function observeReveals() {
  if (!revealIO) return;
  revealIO.disconnect();
  $$('[data-reveal]:not([data-revealed])').forEach((el) => revealIO.observe(el));
}

// Pointer effects: magnetic hero CTA + card border spotlight, one rAF-throttled listener.
let pointerXY = null;
let pointerQueued = false;
let litCards = [];
const MAGNET_PULL = 6;
function pointerFrame() {
  pointerQueued = false;
  const on = pointerXY && finePointer.matches && !reduceMotion.matches;

  const btn = $('#hero .hero-slide.is-active .magnetic');
  if (btn) {
    let t = '';
    if (on) {
      const r = btn.getBoundingClientRect();
      const dx = pointerXY.x - (r.left + r.width / 2);
      const dy = pointerXY.y - (r.top + r.height / 2);
      if (Math.hypot(dx, dy) < Math.max(r.width, r.height) / 2 + 50) {
        const clamp = (v) => Math.max(-MAGNET_PULL, Math.min(MAGNET_PULL, v));
        t = `translate(${clamp(dx * 0.2).toFixed(1)}px, ${clamp(dy * 0.3).toFixed(1)}px)`;
      }
    }
    if (btn.style.transform !== t) btn.style.transform = t;
  }

  const container = on ? pointerXY.target?.closest?.('.game-grid, .game-list') : null;
  const near = [];
  if (container) {
    // Read every rect first, then write, to avoid layout thrash.
    const cards = [...container.children].filter((el) => el.classList.contains('game-card'));
    const rects = cards.map((el) => el.getBoundingClientRect());
    cards.forEach((el, i) => {
      const r = rects[i];
      const dx = Math.max(r.left - pointerXY.x, 0, pointerXY.x - r.right);
      const dy = Math.max(r.top - pointerXY.y, 0, pointerXY.y - r.bottom);
      if (Math.hypot(dx, dy) < 160) near.push([el, pointerXY.x - r.left, pointerXY.y - r.top]);
    });
    near.forEach(([el, x, y]) => { el.style.setProperty('--mx', `${x}px`); el.style.setProperty('--my', `${y}px`); el.classList.add('is-lit'); });
  }
  const nowLit = near.map(([el]) => el);
  litCards.forEach((el) => { if (!nowLit.includes(el)) el.classList.remove('is-lit'); });
  litCards = nowLit;
}
function queuePointer(xy) {
  pointerXY = xy;
  if (!pointerQueued) { pointerQueued = true; requestAnimationFrame(pointerFrame); }
}
document.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'mouse') queuePointer({ x: e.clientX, y: e.clientY, target: e.target });
}, { passive: true });
document.addEventListener('pointerout', (e) => { if (!e.relatedTarget) queuePointer(null); });

// Sticky top bar gains a shadow once scrolled; back-to-top appears after 600px.
const toTop = document.createElement('button');
toTop.type = 'button';
toTop.className = 'to-top';
toTop.setAttribute('aria-label', 'Back to top');
toTop.innerHTML = '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>';
document.body.append(toTop);
toTop.onclick = () => {
  window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  const h = $$('#view-root h1').find((el) => !el.closest('[inert]')) || $('#view-root h2');
  if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
};
let scrollQueued = false;
function onScrollFrame() {
  scrollQueued = false;
  $('.topbar')?.classList.toggle('is-scrolled', window.scrollY > 4);
  const show = window.scrollY > 600;
  if (toTop.classList.contains('show') !== show) {
    toTop.classList.toggle('show', show);
    toTop.inert = !show;
  }
}
toTop.inert = true;
window.addEventListener('scroll', () => {
  if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(onScrollFrame); }
}, { passive: true });

// Menu buttons (Browse, Account): WAI-ARIA menu-button pattern.
function menuItems(menu) { return $$('[role="menuitem"]', menu); }
function openMenu(trigger, viaKeyboard, focusLast = false) {
  closeMenus();
  const menu = document.getElementById(trigger.getAttribute('aria-controls'));
  if (!menu) return;
  menu.classList.toggle('instant', viaKeyboard);
  menu.classList.add('open');
  trigger.setAttribute('aria-expanded', 'true');
  if (viaKeyboard) { const items = menuItems(menu); items[focusLast ? items.length - 1 : 0]?.focus(); }
}
function closeMenus(returnFocusTo = null, viaKeyboard = false) {
  $$('.menu.open').forEach((menu) => {
    menu.classList.toggle('instant', viaKeyboard);
    menu.classList.remove('open');
    $(`[aria-controls="${menu.id}"]`)?.setAttribute('aria-expanded', 'false');
  });
  returnFocusTo?.focus();
}
document.addEventListener('click', (e) => {
  const trigger = e.target.closest('.menu-trigger');
  if (trigger) {
    const open = trigger.getAttribute('aria-expanded') === 'true';
    if (open) closeMenus(null, e.detail === 0);
    else openMenu(trigger, e.detail === 0); // detail 0 = Enter/Space
    return;
  }
  if (!e.target.closest('.menu')) closeMenus();
  else if (e.target.closest('[role="menuitem"]')) closeMenus();
});
document.addEventListener('keydown', (e) => {
  const trigger = e.target.closest?.('.menu-trigger');
  if (trigger && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
    e.preventDefault();
    openMenu(trigger, true, e.key === 'ArrowUp');
    return;
  }
  const menu = e.target.closest?.('.menu.open');
  if (!menu) return;
  const items = menuItems(menu);
  const i = items.indexOf(document.activeElement);
  const owner = $(`[aria-controls="${menu.id}"]`);
  if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
  else if (e.key === 'Home') { e.preventDefault(); items[0].focus(); }
  else if (e.key === 'End') { e.preventDefault(); items[items.length - 1].focus(); }
  else if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); closeMenus(owner, true); }
  else if (e.key === 'Tab') closeMenus(null, true);
});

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

