import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import esbuild from 'esbuild';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const outPath = path.join(rootDir, 'Zetros_2733A_6x6_Teardown_Maintenance_Academy.html');

console.log('[1/4] Building Vite CSS and font assets...');
execSync('npx vite build', { cwd: rootDir, stdio: 'inherit' });

const assetsDir = path.join(distDir, 'assets');
const assetFiles = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];
const cssFiles = assetFiles.filter((f) => f.endsWith('.css'));

if (cssFiles.length === 0) {
  throw new Error('Expected compiled CSS in dist/assets/, found none.');
}

console.log('[2/4] Inlining compiled CSS and local @fontsource fonts...');
let combinedCss = '';
for (const cssFile of cssFiles) {
  let css = fs.readFileSync(path.join(assetsDir, cssFile), 'utf8');
  // Replace local asset url(...) entries (e.g. woff2/woff/ttf) with base64 data URIs
  css = css.replace(/url\((['"]?)([^)'"]+)\1\)/g, (full, _q, rawUrl) => {
    const cleanUrl = rawUrl.split('?')[0].split('#')[0];
    if (cleanUrl.startsWith('data:')) return full;
    if (/^https?:\/\//i.test(cleanUrl)) {
      throw new Error(`External URL found in CSS: ${cleanUrl}`);
    }
    const relFromDist = cleanUrl.startsWith('/') ? cleanUrl.slice(1) : path.posix.join('assets', cleanUrl);
    const resolved = path.join(distDir, relFromDist);
    if (!fs.existsSync(resolved)) {
      console.warn(`Warning: Missing font/asset referenced in CSS: ${resolved}`);
      return 'none';
    }
    const ext = path.extname(resolved).toLowerCase();
    const mime =
      ext === '.woff2'
        ? 'font/woff2'
        : ext === '.woff'
        ? 'font/woff'
        : ext === '.ttf'
        ? 'font/ttf'
        : ext === '.svg'
        ? 'image/svg+xml'
        : 'application/octet-stream';
    const b64 = fs.readFileSync(resolved).toString('base64');
    return `url("data:${mime};base64,${b64}")`;
  });
  combinedCss += `\n${css}`;
}

console.log('[3/4] Bundling TypeScript + React + Three.js + Research JSON as classic IIFE...');
const jsResult = await esbuild.build({
  entryPoints: [path.join(rootDir, 'src/main.tsx')],
  bundle: true,
  minify: true,
  format: 'iife',
  platform: 'browser',
  target: ['es2020'],
  write: false,
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  loader: {
    '.css': 'empty',
    '.woff': 'empty',
    '.woff2': 'empty',
    '.ttf': 'empty',
    '.json': 'json',
  },
});

if (!jsResult.outputFiles || jsResult.outputFiles.length === 0) {
  throw new Error('esbuild failed to produce output script.');
}

const rawJs = jsResult.outputFiles[0].text;
const safeCss = combinedCss.replace(/<\/style/gi, '<\\/style');
const safeJs = rawJs.replace(/<\/script/gi, '<\\/script');

console.log('[4/4] Assembling self-contained single-file HTML...');
let htmlTemplate = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
// Remove external Vite dev script or stylesheet links
htmlTemplate = htmlTemplate
  .replace(/<script\b[^>]*type=["']module["'][^>]*>[\s\S]*?<\/script>/gi, '')
  .replace(/<script\b[^>]*src=[^>]*>[\s\S]*?<\/script>/gi, '')
  .replace(/<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi, '');

const finalHtml = htmlTemplate
  .replace('</head>', () => `  <style>\n${safeCss}\n  </style>\n</head>`)
  .replace('</body>', () => `  <script>\n${safeJs}\n  </script>\n</body>`);

fs.writeFileSync(outPath, finalHtml, 'utf8');
const artifactDir = path.join(
  rootDir,
  '.aistudio/artifacts/brain/1522f050-13f4-43a4-bf01-3f6783f9f600'
);
if (fs.existsSync(artifactDir)) {
  fs.copyFileSync(
    outPath,
    path.join(artifactDir, 'Zetros_2733A_6x6_Teardown_Maintenance_Academy.html')
  );
}
const stats = fs.statSync(outPath);
console.log(
  `Created ${path.basename(outPath)} (${stats.size} bytes / ${(stats.size / (1024 * 1024)).toFixed(2)} MB)`
);
