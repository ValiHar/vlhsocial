// Give each public URL a real entry point, even on hosts without SPA rewrites.
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const template = await readFile('dist/index.html', 'utf8');
const projects = JSON.parse(await readFile('src/projects.json', 'utf8'));
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

async function page(path, title, description) {
  const html = template
    .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)} — Valentin Hartig</title>`)
    .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${escape(description)}">`);
  await mkdir(`dist/${path}`, { recursive: true });
  await writeFile(`dist/${path}/index.html`, html);
}

await page('links', 'Links', 'Find Valentin Hartig’s social profiles, projects and research publications.');
await page('cv', 'CV', 'Employment, education, internships, fellowships and publications of Valentin Hartig, consultant and software engineer in Munich.');
for (const project of projects) {
  await page(`projects/${project.slug}`, project.title, project.summary);
}
