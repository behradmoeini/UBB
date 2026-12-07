// Description: Renders the Persian search keyboard's letter keys as PNGs.
// Roku's keyboard keys cannot use a custom font, and the system fonts have no Arabic
// script glyphs, so each letter key is an icon: white (normal) and black (focused).
// Output: playlet-lib/src/images/kb-fa/<codepoint>-white.png / -black.png
// Usage: node tools/make-fa-keyboard-icons.js

const { convert } = require('convert-svg-to-png');
const { readFileSync, writeFileSync, mkdirSync } = require('fs');
const path = require('path');

const LETTERS = 'آ ا ب پ ت ث ج چ ح خ د ذ ر ز ژ س ش ص ض ط ظ ع غ ف ق ک گ ل م ن و ه ی ئ ء'.split(' ');
const SIZE = 32;

(async () => {
    const root = path.join(__dirname, '..', 'playlet-lib', 'src');
    const font = readFileSync(path.join(root, 'fonts', 'Vazirmatn-Medium.ttf')).toString('base64');
    const outDir = path.join(root, 'images', 'kb-fa');
    mkdirSync(outDir, { recursive: true });

    for (const letter of LETTERS) {
        const code = letter.codePointAt(0).toString(16).padStart(4, '0');
        for (const [name, color] of [['white', '#ffffff'], ['black', '#000000']]) {
            const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}">
<style>@font-face { font-family: V; src: url(data:font/ttf;base64,${font}); }</style>
<text x="50%" y="50%" dominant-baseline="central" text-anchor="middle" font-family="V" font-size="22" fill="${color}">${letter}</text>
</svg>`;
            const png = await convert(svg, { width: SIZE, height: SIZE, launch: { args: ['--no-sandbox'], executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' } });
            writeFileSync(path.join(outDir, `${code}-${name}.png`), png);
        }
        process.stdout.write(letter + ' ');
    }
    console.log(`\n${LETTERS.length * 2} icons in ${outDir}`);
})();
