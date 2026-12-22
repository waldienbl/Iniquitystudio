const characters = {
  zairel: {
    role: 'The Leader',
    name: 'Zairel',
    description: 'Stoic, knowledgeable, determined, and naturally authoritative, with a bad habit of deadpan humor and dad jokes. A gifted engineer carrying extensive knowledge from the Lab. At first, he was driven by trauma and revenge before learning restraint, peace, and a greater responsibility to lead others.',
  },
  elijah: {
    role: 'The Restorer',
    name: 'Elijah',
    description: 'Wise, empathetic, calm, stubborn, and spiritually grounded. The overarching protagonist who represents restoration and selflessness. He changes the people around him and ultimately chooses his greater purpose over his former life.',
  },
  kaizen: {
    role: 'The Magnate',
    name: 'Kaizen',
    description: 'Quiet, rebellious, intelligent, strategic, and morally conflicted. Raised by the world’s most powerful family to embrace selfishness and power, he gradually learns to reject everything his upbringing taught him. His transformation becomes proof that even someone raised in the worst ways can choose a different path.',
  },
  nathaniel: {
    role: 'The Survivor',
    name: 'Nathaniel',
    description: 'Cowardly, compassionate, passionate, witty, and deeply relatable. An orphan raised by an outcast community, he has a strong sense of justice yet lacks the courage and purpose to act on it. His journey transforms fear-driven survival into strength to protect others.',
  },
  atarah: {
    role: 'The Crafter',
    name: 'Atarah',
    description: 'Creative, intelligent, independent, resourceful, and difficult to work with. An inventor, fighter, spy, and medical student who solves problems by understanding systems and exploiting weaknesses. Her journey forces her to lower her emotional walls, trust others, and discover the real purpose of her amazing talents.',
  },
  bariel: {
    role: 'The Maestro',
    name: 'Bariel',
    description: 'Charismatic, brilliant, manipulative, and ruthlessly ambitious, with an exceptional understanding of human behavior and a natural talent for music. The son of a powerful authoritarian leader, he rises to prominence by exposing his father’s corruption while secretly pursuing absolute control. He seeks to corrupt humanity’s natural talents into Iniquities.',
  },
};

const byId = (id) => document.getElementById(id);

// Teaser: plays silently on its own, unless the visitor prefers reduced motion
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  byId('teaser').play().catch(() => {});
}

// Character picker
const tabs = [...document.querySelectorAll('[data-character]')];

function selectCharacter(tab) {
  const key = tab.dataset.character;
  const character = characters[key];
  for (const other of tabs) {
    other.setAttribute('aria-selected', String(other === tab));
    other.tabIndex = other === tab ? 0 : -1;
  }
  byId('character-image').src = `assets/img/${key}.webp`;
  byId('character-image').alt = character.name;
  byId('character-role').textContent = character.role;
  byId('character-name').textContent = character.name;
  byId('character-description').textContent = character.description;
  byId('character-panel').setAttribute('aria-labelledby', tab.id);
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectCharacter(tab));
  tab.addEventListener('keydown', (event) => {
    const last = tabs.length - 1;
    const target = {
      ArrowRight: i === last ? 0 : i + 1,
      ArrowLeft: i === 0 ? last : i - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    selectCharacter(tabs[target]);
    tabs[target].focus();
  });
});

// Map: click to enlarge, click anywhere or press Escape to close
const mapDialog = byId('map-dialog');
byId('map-open').addEventListener('click', () => mapDialog.showModal());
mapDialog.addEventListener('click', () => mapDialog.close());
