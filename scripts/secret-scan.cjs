const { execFileSync } = require('node:child_process');
const { readFileSync } = require('node:fs');

const terms = ['SEC' + 'RET', 'TO' + 'KEN', 'PASS' + 'WORD', 'PRIVATE' + ' KEY', 'BEGIN' + ' RSA', 'BEGIN' + ' OPENSSH'];
const pattern = new RegExp(terms.join('|'));
const documentedCommand = 'rg -n "' + terms.join('|') + '" .';

/** @param {string} path @param {string} contents */
function matches(path, contents) {
  return contents.split('\n').flatMap((line, index) =>
    pattern.test(line) && !(path === 'agents/PROJECT.md' && line === documentedCommand)
      ? [index + 1] : []);
}

if (require.main === module) {
  const paths = execFileSync('git', ['ls-files', '-z']).toString().split('\0').filter(Boolean);
  let found = false;
  for (const path of paths) {
    const contents = readFileSync(path);
    if (contents.includes(0)) continue;
    for (const line of matches(path, contents.toString('utf8'))) {
      console.error(`${path}:${line}: potential sensitive material`);
      found = true;
    }
  }
  if (found) process.exitCode = 1;
}

module.exports = { matches };
