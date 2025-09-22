// Player stats and level progression
const playerStats = {
  level: 1,
  hp: 40,
  battlesWon: 0,
  maxLevel: 100,
  armor: 'Basic Armor',
  powers: 'Basic Powers',
  coins: 0,
  inventory: [],
  currentRegion: 'Mainland Island',
  element: null, // Assigned on first login
  helperActive: false,
  avatar: null,
  petTeam: [],
  achievements: [],
  housing: {},
  guild: null,
  dailyLoginStreak: 0,
  firstLogin: true,
  timeOfDay: 'Day',
  weather: 'Clear',
  currentSeason: 'None',
  trophyPoints: 0
};

const rarityCostMultiplier = {
  Common: 1,
  Uncommon: 1.5,
  Rare: 2,
  Epic: 3,
  Legendary: 5
};

const seasonalBoosts = {
  'Christmas': { element: 'Ice', boost: 0.2, dates: ['11-23', '12-27'] },
  'Halloween': { element: 'Shadow', boost: 0.2, dates: ['09-30', '11-15'] },
  'Summer': {
    element: 'All',
    boost: { default: 0.1, Fire: 0.3, Light: 0.3 },
    dates: ['06-01', '08-09']
  }
};

const raritySellValue = {
  Common: 10,
  Uncommon: 25,
  Rare: 50,
  Epic: 100,
  Legendary: 200
};

function releasePet(pet) {
  const index = playerStats.petTeam.indexOf(pet);
  if (index > -1) {
    playerStats.petTeam.splice(index, 1);
    playerStats.coins += raritySellValue[pet.rarity] || 5;
    return `${pet.name} released for ${raritySellValue[pet.rarity] || 5} coins.`;
  }
  return 'Pet not found';
}

function applyFestivalEffects(currentDate) {
  const formatted = currentDate.toISOString().slice(5, 10);
  Object.entries(seasonalBoosts).forEach(([name, { element, boost, dates }]) => {
    const [start, end] = dates;
    if (formatted >= start && formatted <= end) {
      playerStats.currentSeason = name;
      console.log(`${name} Festival Active!`);
    }
  });
  if (formatted === '10-24') {
    playerStats.coins += 500;
    console.log('Login Bonus: 500 coins awarded!');
  }
}

function initializeFirstLogin() {
  if (playerStats.firstLogin) {
    playerStats.firstLogin = false;
    console.log("Welcome to Hidden Island!");
    console.log("Here's your backstory...");
    console.log("Setting up your avatar...");
    playerStats.avatar = {
      eyes: 'Round',
      eyeColor: 'Brown',
      hair: 'Short',
      hairColor: 'Black',
      gender: 'Unspecified'
    };
    const starterPet = { name: 'Starter Pet', element: playerStats.element, rarity: 'Uncommon' };
    playerStats.petTeam.push(starterPet);
  }
}

function toggleTimeOfDay() {
  playerStats.timeOfDay = playerStats.timeOfDay === 'Day' ? 'Night' : 'Day';
}

function updateWeather(region) {
  if (playerStats.currentSeason === 'Christmas' && region === 'Mainland Island') {
    playerStats.weather = 'Snow';
  } else {
    playerStats.weather = 'Clear';
  }
}

function joinGuild(guildName) {
  playerStats.guild = guildName;
  console.log(`Joined the guild: ${guildName}`);
}

function earnAchievement(name) {
  if (!playerStats.achievements.includes(name)) {
    playerStats.achievements.push(name);
    console.log(`Achievement unlocked: ${name}`);
  }
}

function setupHousing() {
  playerStats.housing = {
    decorated: false,
    items: []
  };
}

function decorateHouse(item) {
  playerStats.housing.items.push(item);
  playerStats.housing.decorated = true;
}

function createComboPower(power1, power2) {
  return `${power1}-${power2} Synergy`;
}

function usePetBuff(pet, effect) {
  console.log(`${pet.name} uses ${effect} buff.`);
}

function addCosmetic(item) {
  playerStats.inventory.push({ ...item, cosmetic: true });
}

function tradeItem(player, otherPlayer, item) {
  // Placeholder for trading logic
  console.log(`${player} traded ${item.name} to ${otherPlayer}`);
}

function addPvPBattle(player1, player2) {
  console.log(`${player1} vs ${player2} PvP Battle started.`);
}

function assignDailyQuest() {
  console.log('Daily quest: Collect 5 elemental shards.');
}

function addSecretQuest(trigger) {
  if (trigger === 'hiddenStone') {
    console.log('Secret Quest Unlocked! Follow the glowing path...');
  }
}

function enableTurnOrder() {
  console.log('Turn order based on pet speed enabled.');
}

function allowKeyRebinds() {
  console.log('Custom key bindings now available in settings.');
}

function toggleAssistMode() {
  playerStats.assistMode = !playerStats.assistMode;
  console.log(playerStats.assistMode ? 'Assist Mode ON' : 'Assist Mode OFF');
}

// These are new systems that would later be integrated visually and into the gameplay flow.
