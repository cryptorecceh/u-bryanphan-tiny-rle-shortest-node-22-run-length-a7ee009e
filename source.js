// Readable source for main.ts — the golfed one-line entrypoint.
// Same algorithm: read the first file in /input, strip digits and
// newlines, run-length encode each maximal run as <count><char>,
// and write the result to /output/<name without its last 2 chars>out.
const fs = require('fs');
const name = '' + fs.readdirSync('/input');
const text = '' + fs.readFileSync('/input/' + name);
const encoded = text.replace(/\d+\n|(.)\1*/g, (match, ch) => ch ? match.length + ch : '');
const outName = name.slice(0, -2) + 'out';
fs.writeFileSync('/output/' + outName, encoded);
