const fs = require('fs');
const path = require('path');

// The joke: blame the delay on an NPC labor strike picketing the loading screen.
const text = 'We had to delay the game again: the NPCs unionized, demanded overtime pay in gold coins, and are now picketing outside the loading screen.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text + '\n');
