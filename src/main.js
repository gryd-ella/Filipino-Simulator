
import './style.css';

const STORAGE_KEY = 'filipino-life-simulator-stage1';

const provinces = [
  { city: 'Angeles City', region: 'Central Luzon' },
  { city: 'Quezon City', region: 'Metro Manila' },
  { city: 'Manila', region: 'Metro Manila' },
  { city: 'Baguio City', region: 'Cordillera Administrative Region' },
  { city: 'Cebu City', region: 'Central Visayas' },
  { city: 'Iloilo City', region: 'Western Visayas' },
  { city: 'Davao City', region: 'Davao Region' },
  { city: 'Cagayan de Oro', region: 'Northern Mindanao' },
  { city: 'Legazpi City', region: 'Bicol Region' },
  { city: 'San Fernando', region: 'Ilocos Region' },
  { city: 'Puerto Princesa', region: 'MIMAROPA' },
  { city: 'Tagbilaran City', region: 'Central Visayas' }
];

const firstNames = {
  male: ['Adrian', 'Angelo', 'Carlo', 'Daniel', 'Gabriel', 'Joshua', 'Liam', 'Miguel', 'Nathan', 'Paolo'],
  female: ['Aira', 'Andrea', 'Angela', 'Bianca', 'Camille', 'Isabella', 'Jasmine', 'Maria', 'Nicole', 'Sofia']
};

const surnames = ['Abad', 'Aquino', 'Bautista', 'Castillo', 'Cruz', 'Garcia', 'Lim', 'Mendoza', 'Reyes', 'Santos', 'Torres', 'Villanueva'];

const jobs = ['public school teacher', 'construction worker', 'small store owner', 'office employee', 'driver', 'factory worker', 'nurse', 'farmer', 'freelance worker', 'currently unemployed'];

const familyTypes = [
  { label: 'Low-income household', income: 9000, savings: 500, home: 'Shared or rented home', pressure: 'High financial pressure' },
  { label: 'Working-class household', income: 16000, savings: 2500, home: 'Small family home', pressure: 'Regular budget pressure' },
  { label: 'Middle-income household', income: 32000, savings: 9000, home: 'Family-owned or mortgaged home', pressure: 'Manageable but significant expenses' },
  { label: 'Comfortable household', income: 65000, savings: 25000, home: 'Comfortable family home', pressure: 'Fewer immediate financial constraints' }
];

const pick = items => items[Math.floor(Math.random() * items.length)];
const int = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function generateCharacter() {
  const gender = pick(['male', 'female']);
  const place = pick(provinces);
  const family = pick(familyTypes);
  const firstName = pick(firstNames[gender]);
  const surname = pick(surnames);
  const birthYear = int(2000, 2026);
  const month = pick(['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']);

  return {
    id: `FL-${Date.now().toString(36).toUpperCase()}-${int(100, 999)}`,
    firstName,
    surname,
    fullName: `${firstName} ${surname}`,
    gender,
    age: 0,
    birthday: `${month} ${int(1, 28)}, ${birthYear}`,
    birthYear,
    currentYear: birthYear,
    nationality: 'Filipino',
    birthplace: `${place.city}, ${place.region}, Philippines`,
    familyBackground: family.label,
    householdIncome: family.income,
    familySavings: family.savings,
    familyHome: family.home,
    familyPressure: family.pressure,
    parent1: pick(firstNames[gender === 'male' ? 'female' : 'male']),
    parent2: pick(firstNames[gender === 'male' ? 'male' : 'female']),
    parent1Occupation: pick(jobs),
    parent2Occupation: pick(jobs),
    siblings: int(0, 5),
    startingMoney: 0,
    stats: {
      health: int(65, 100),
      happiness: int(45, 85),
      intelligence: int(35, 85),
      appearance: int(35, 90),
      discipline: int(25, 80),
      social: int(25, 85)
    },
    history: [],
    isAlive: true,
    createdAt: new Date().toISOString()
  };
}

function loadCharacter() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

let character = loadCharacter();

function saveCharacter() {
  if (character) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(character));
  }
}


function createFamilyMembers() {
  const members = [
    {
      name: character.parent1,
      role: 'Parent / Guardian 1',
      age: character.age + int(25, 40),
      occupation: character.parent1Occupation,
      relationship: int(60, 95),
      health: int(65, 100),
      alive: true
    },
    {
      name: character.parent2,
      role: 'Parent / Guardian 2',
      age: character.age + int(25, 40),
      occupation: character.parent2Occupation,
      relationship: int(60, 95),
      health: int(65, 100),
      alive: true
    }
  ];

  for (let i = 0; i < character.siblings; i++) {
    const gender = pick(['male', 'female']);

    members.push({
      name: `${pick(firstNames[gender])} ${character.surname}`,
      role: 'Sibling',
      age: Math.max(0, character.age + int(-8, 8)),
      occupation: 'Not applicable',
      relationship: int(50, 95),
      health: int(70, 100),
      alive: true
    });
  }

  return members;
}


function initializeLife() {
  if (!character) return;

  character.birthYear ||= Number(character.birthday.split(', ')[1]);
  character.currentYear ||= character.birthYear;
  character.history ||= [`Born in ${character.birthplace}.`];
  character.isAlive = character.isAlive !== false;
  if (!character.familyMembers) {
  character.familyMembers = createFamilyMembers();
}

if (character.familyRelationship === undefined) {
  character.familyRelationship = int(60, 90);
}

  saveCharacter();
}

function changeStat(stat, amount) {
  character.stats[stat] = Math.max(0, Math.min(100, character.stats[stat] + amount));
}

function getYearlyEvent() {
  const age = character.age;

  const events = [
    { text: 'Your family celebrated your birthday.', effects: { happiness: 3 } },
    { text: 'Your family experienced financial difficulties.', effects: { happiness: -4, health: -2 } },
    { text: 'You received extra care and support from your family.', effects: { happiness: 5, health: 2 } },
    { text: 'You became more curious about the world.', effects: { intelligence: 2, social: 1 } },
    { text: 'A difficult year affected your emotional well-being.', effects: { happiness: -5 } }
  ];

  if (age >= 3) {
    events.push({ text: 'You started learning new things.', effects: { intelligence: 3, discipline: 1 } });
  }

  if (age >= 6) {
    events.push({ text: 'You made new friends.', effects: { happiness: 3, social: 3 } });
  }

  if (age >= 13) {
    events.push({ text: 'You experienced the challenges of adolescence.', effects: { happiness: -2, social: 2 } });
  }

  if (age >= 18) {
    events.push({ text: 'You began thinking about your future.', effects: { discipline: 2, intelligence: 1 } });
  }

  if (age >= 60) {
    events.push({ text: 'You experienced some changes associated with aging.', effects: { health: -3 } });
  }

  return pick(events);
}


function getFamilyEvent() {
  const events = [
    {
      text: 'Your family spent quality time together.',
      relationship: 5,
      happiness: 4
    },
    {
      text: 'Your family experienced a disagreement.',
      relationship: -5,
      happiness: -3
    },
    {
      text: 'Your parents discussed household expenses.',
      relationship: 0,
      happiness: -2
    },
    {
      text: 'A family member supported you during a difficult moment.',
      relationship: 4,
      happiness: 5
    },
    {
      text: 'Your family celebrated a special occasion.',
      relationship: 6,
      happiness: 4
    },
    {
      text: 'Your family had a stressful year.',
      relationship: -3,
      happiness: -4
    }
  ];

  return pick(events);
}


function ageUp() {
  if (!character || !character.isAlive) return;

  character.age++;
  character.familyMembers.forEach(member => {
  if (member.alive) {
    member.age++;
  }
});

const familyEvent = getFamilyEvent();

character.familyRelationship = Math.max(
  0,
  Math.min(100, character.familyRelationship + familyEvent.relationship)
);

changeStat('happiness', familyEvent.happiness);

character.history.unshift(
  `Family: ${familyEvent.text}`
);
  character.currentYear++;

  const event = getYearlyEvent();

  Object.entries(event.effects).forEach(([stat, amount]) => {
    changeStat(stat, amount);
  });

  character.history.unshift(
    `Age ${character.age} (${character.currentYear}): ${event.text}`
  );

  saveCharacter();
  render();
}

function statMarkup(label, value) {
  return `
    <div class="stat">
      <div class="stat-heading">
        <span>${label}</span>
        <strong>${value}/100</strong>
      </div>
      <div class="meter">
        <span style="width:${value}%"></span>
      </div>
    </div>`;
}

function render() {
  const app = document.querySelector('#app');

  if (!character) {
    app.innerHTML = `
      <main class="shell welcome-shell">
        <div class="topline">
          <span class="flag">🇵🇭</span>
          <span>AN ORIGINAL LIFE SIMULATION</span>
        </div>
        <section class="hero">
          <p class="eyebrow">YOUR LIFE. YOUR CONSEQUENCES.</p>
          <h1>Filipino<br><span>Life Simulator</span></h1>
          <p class="intro">Begin with a randomly generated life in the Philippines. Your family, birthplace, and circumstances are not chosen for you. What happens next is shaped by your decisions.</p>
          <div class="rules">
            <div><b>01</b><span>Randomized beginnings</span></div>
            <div><b>02</b><span>Realistic, unforgiving difficulty</span></div>
            <div><b>03</b><span>Philippines and overseas life paths</span></div>
          </div>
          <button class="primary-button" id="new-life">Generate my life →</button>
          <p class="small-note">Stage 2 prototype · Your character is saved on this device.</p>
        </section>
      </main>`;

    document.querySelector('#new-life').addEventListener('click', () => {
      character = generateCharacter();
      saveCharacter();
      render();
    });
    return;
  }

  app.innerHTML = `
    <main class="shell">
      <header class="app-header">
        <div>
          <div class="brand-mark">🇵🇭 <span>FILIPINO LIFE SIMULATOR</span></div>
          <p class="muted">A life shaped by circumstance and choice.</p>
        </div>
        <button class="text-button" id="new-character">New life ↻</button>
      </header>

      <section class="profile-card">
        <div class="profile-top">
          <span class="tag">YOUR LIFE</span>
          <span class="age">AGE ${character.age}</span>
        </div>
        <div class="avatar">${character.gender === 'male' ? '👨🏻' : '👩🏻'}</div>
        <h1>${character.fullName}</h1>
        <p class="muted">${character.gender === 'male' ? 'Male' : 'Female'} · ${character.nationality} citizen</p>
        <div class="profile-facts">
          <div><small>Birth date</small><b>${character.birthday}</b></div>
          <div><small>Birthplace</small><b>${character.birthplace}</b></div>
          <div><small>Personal money</small><b>₱${character.startingMoney.toLocaleString('en-PH')}</b></div>
        </div>
      </section>

      <section class="age-control">
        <p class="eyebrow">YOUR NEXT YEAR</p>
        <h2>What will happen next?</h2>
        <p>Advance one year to experience new events and changes in your life.</p>
        <button class="primary-button" id="age-up">Age Up →</button>
        <p class="small-note">Current year: ${character.currentYear}</p>
      </section>

      <section class="section">
        <div class="section-title">
          <div><p class="eyebrow">YOUR STARTING POINT</p><h2>Family circumstances</h2></div>
          <span class="section-icon">⌂</span>
        </div>
        <div class="info-grid">
          <div class="info-tile"><small>Household</small><b>${character.familyBackground}</b></div>
          <div class="info-tile"><small>Family income / month</small><b>₱${character.householdIncome.toLocaleString('en-PH')}</b></div>
          <div class="info-tile"><small>Family savings</small><b>₱${character.familySavings.toLocaleString('en-PH')}</b></div>
          <div class="info-tile"><small>Living situation</small><b>${character.familyHome}</b></div>
          <div class="info-tile"><small>Parent / guardian 1</small><b>${character.parent1} · ${character.parent1Occupation}</b></div>
          <div class="info-tile"><small>Parent / guardian 2</small><b>${character.parent2} · ${character.parent2Occupation}</b></div>
          <div class="info-tile"><small>Siblings</small><b>${character.siblings}</b></div>
          <div class="info-tile"><small>Financial pressure</small><b>${character.familyPressure}</b></div>
        </div>
      </section>

      <section class="section">
        <div class="section-title">
          <div><p class="eyebrow">CHARACTER ATTRIBUTES</p><h2>Character condition</h2></div>
        </div>
        <div class="stats-card">
          ${statMarkup('Health', character.stats.health)}
          ${statMarkup('Happiness', character.stats.happiness)}
          ${statMarkup('Intelligence', character.stats.intelligence)}
          ${statMarkup('Appearance', character.stats.appearance)}
          ${statMarkup('Discipline', character.stats.discipline)}
          ${statMarkup('Social ability', character.stats.social)}
        </div>
        <p class="hint">Your attributes change as you experience different events throughout life.</p>
      </section>


<section class="section">
  <div class="section-title">
    <div>
      <p class="eyebrow">YOUR FAMILY</p>
      <h2>Family members</h2>
    </div>
  </div>

  <div class="family-list">
    ${character.familyMembers.map(member => `
      <div class="family-member">
        <div>
          <b>${member.name}</b>
          <p>${member.role} · Age ${member.age}</p>
          <p>${member.occupation}</p>
          <p>Health: ${member.health}/100</p>
          <p>Relationship: ${member.relationship}/100</p>
          <strong>${member.alive ? 'Alive' : 'Deceased'}</strong>
        </div>
      </div>
    `).join('')}
  </div>

  <div class="family-relationship">
    <b>Overall family relationship</b>
    <h2>${character.familyRelationship}/100</h2>
  </div>
</section>


      <section class="section">
        <div class="section-title">
          <div><p class="eyebrow">YOUR STORY</p><h2>Life history</h2></div>
        </div>
        <div class="history-list">
          ${character.history.map(item => `<div class="history-item">${item}</div>`).join('')}
        </div>
      </section>

      <section class="notice">
        <span>⚠</span>
        <div><b>Stage 2: Aging system</b><p>Your character now grows older, experiences yearly events, and develops changing attributes.</p></div>
      </section>

      <footer>
        <span>FILIPINO LIFE SIMULATOR</span>
        <span>STAGE 2 · BUILD 0.2.0</span>
      </footer>
    </main>`;

  document.querySelector('#age-up').addEventListener('click', ageUp);

  document.querySelector('#new-character').addEventListener('click', () => {
    if (confirm('Generate a new randomized life? This replaces your current character.')) {
      character = generateCharacter();
      saveCharacter();
      render();
    }
  });
}

initializeLife();
render();
