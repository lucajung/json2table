const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const sourcePath = path.join(root, 'dist', 'cjs', 'index.js');
const targetPath = path.join(root, 'docs', 'assets', 'js', 'package.js');
const source = fs.readFileSync(sourcePath, 'utf8');

const browserBundle = `(function () {
    var exports = {};
    var module = { exports: exports };
${source.split('\n').map(line => `    ${line}`).join('\n')}
    window.render = module.exports.render || exports.render;
}());
`;

fs.writeFileSync(targetPath, browserBundle);
