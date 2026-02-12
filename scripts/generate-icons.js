const fs = require('fs-extra');
const path = require('path');
const glob = require('glob');
const { optimize } = require('svgo');
const cheerio = require('cheerio');
const camelCaseModule = require('camelcase');
const camelCase =
  camelCaseModule && camelCaseModule.default
    ? camelCaseModule.default
    : camelCaseModule;
const prettier = require('prettier');

const SRC = path.join(__dirname, '..', 'src', 'svg');
const OUT = path.join(__dirname, '..', 'src', 'components');

fs.ensureDirSync(OUT);

const files = glob.sync('**/*.svg', { cwd: SRC });

const prettierConfig = (prettier.resolveConfigSync &&
  prettier.resolveConfigSync(process.cwd())) || { parser: 'typescript' };

const components = [];

files.forEach((file) => {
  const filePath = path.join(SRC, file);
  const svg = fs.readFileSync(filePath, 'utf8');

  const optimized = optimize(svg, {
    multipass: true,
    plugins: [{ name: 'preset-default' }, { name: 'removeXMLNS' }],
  }).data;

  const $ = cheerio.load(optimized, { xmlMode: true });
  const $svg = $('svg');
  const viewBox = $svg.attr('viewBox') || '0 0 24 24';

  $svg.removeAttr('width').removeAttr('height');
  $svg.find('[fill]').each((i, el) => $(el).removeAttr('fill'));

  let inner = $svg.html() || '';
  const baseName = path.basename(file, '.svg');
  const componentName = camelCase(baseName, { pascalCase: true });

  components.push(componentName);

  const code = `import React from "react";
import { createIcon } from "../utils/createIcon";

export const ${componentName} = createIcon("${componentName}", (
  <>
    ${inner}
  </>
), "${viewBox}");
`;

  const formatted = prettier.format(code, prettierConfig);
  fs.writeFileSync(path.join(OUT, `${componentName}.tsx`), formatted, 'utf8');
});

const indexLines = components
  .map((n) => `export { ${n} } from './${n}';`)
  .join('\n');
const indexContent = prettier.format(indexLines + '\n', prettierConfig);
fs.writeFileSync(path.join(OUT, 'index.ts'), indexContent, 'utf8');

console.log('Generated', components.length, 'icons.');
