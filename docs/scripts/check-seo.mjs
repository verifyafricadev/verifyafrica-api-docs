#!/usr/bin/env node
/**
 * Checks that every docs page has complete SEO metadata.
 *
 *   node scripts/check-seo.mjs         # report problems, exit 1 if any
 *   node scripts/check-seo.mjs --fix   # copy title/description from page-seo.ts into MDX frontmatter
 *
 * page-seo.ts is the source of truth. Zudoku renders <title> and
 * <meta name="description"> from each MDX file's frontmatter, while the SEO
 * plugin renders Open Graph, Twitter and JSON-LD tags from page-seo.ts, so the
 * two must agree.
 *
 * Requires Node 22.18+ (built-in TypeScript type stripping).
 */
import { mkdtemp, readFile, readdir, writeFile, copyFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PAGES_DIR = path.join(ROOT, "pages");
const TITLE_SUFFIX = " | VerifyAfrica Docs";
const fix = process.argv.includes("--fix");

async function loadPageSeo() {
	// page-seo.ts uses extensionless imports (bundler style); copy to a temp
	// dir with explicit .ts extensions so Node can import it directly.
	const dir = await mkdtemp(path.join(tmpdir(), "va-seo-"));
	await copyFile(path.join(ROOT, "site-seo.ts"), path.join(dir, "site-seo.ts"));
	const src = await readFile(path.join(ROOT, "page-seo.ts"), "utf8");
	await writeFile(
		path.join(dir, "page-seo.ts"),
		src.replace('from "./site-seo"', 'from "./site-seo.ts"'),
	);
	return (await import(pathToFileURL(path.join(dir, "page-seo.ts")).href)).PAGE_SEO;
}

async function listMdx(dir) {
	const out = [];
	for (const entry of await readdir(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) out.push(...(await listMdx(full)));
		else if (/\.mdx?$/.test(entry.name)) out.push(full);
	}
	return out.sort();
}

function routeFor(file) {
	const rel = path.relative(PAGES_DIR, file).replace(/\.mdx?$/, "").split(path.sep).join("/");
	// introduction.mdx is served at `/` (see endpoint-navigation.ts).
	return rel === "introduction" ? "/" : `/${rel}`;
}

const FM_RE = /^---\n([\s\S]*?)\n---\n/;

function readField(frontmatter, key) {
	const m = frontmatter.match(new RegExp(`^${key}:\\s*(.*)$`, "m"));
	if (!m) return undefined;
	const raw = m[1].trim();
	if (raw.startsWith('"')) return JSON.parse(raw);
	if (raw.startsWith("'")) return raw.slice(1, -1).replace(/''/g, "'");
	return raw;
}

function writeField(frontmatter, key, value) {
	const line = `${key}: ${JSON.stringify(value)}`;
	const re = new RegExp(`^${key}:.*$`, "m");
	return re.test(frontmatter) ? frontmatter.replace(re, line) : `${line}\n${frontmatter}`;
}

const PAGE_SEO = await loadPageSeo();
const problems = [];
const warn = (route, msg) => problems.push(`${route}: ${msg}`);
let fixed = 0;

for (const file of await listMdx(PAGES_DIR)) {
	const route = routeFor(file);
	const seo = PAGE_SEO[route];
	if (!seo) {
		warn(route, "missing entry in page-seo.ts");
		continue;
	}
	let text = await readFile(file, "utf8");
	const fm = text.match(FM_RE);
	if (!fm) {
		warn(route, "missing frontmatter");
		continue;
	}
	let frontmatter = fm[1];
	for (const key of ["title", "description"]) {
		if (readField(frontmatter, key) !== seo[key]) {
			if (fix) frontmatter = writeField(frontmatter, key, seo[key]);
			else warn(route, `frontmatter ${key} differs from page-seo.ts (run with --fix)`);
		}
	}
	if (fix && frontmatter !== fm[1]) {
		text = text.replace(FM_RE, `---\n${frontmatter}\n---\n`);
		await writeFile(file, text);
		fixed++;
	}
}

const titles = new Map();
const descriptions = new Map();
for (const [route, seo] of Object.entries(PAGE_SEO)) {
	const full = seo.title + TITLE_SUFFIX;
	if (full.length > 70) warn(route, `title is ${full.length} chars with suffix (aim for <= 70)`);
	const len = seo.description.length;
	if (len < 70 || len > 160) warn(route, `description is ${len} chars (aim for 70-160)`);
	if (!seo.keywords?.length) warn(route, "no keywords");
	if (seo.parent && !PAGE_SEO[seo.parent]) warn(route, `parent ${seo.parent} has no entry`);
	if (titles.has(seo.title)) warn(route, `duplicate title (also ${titles.get(seo.title)})`);
	if (descriptions.has(seo.description)) warn(route, `duplicate description (also ${descriptions.get(seo.description)})`);
	titles.set(seo.title, route);
	descriptions.set(seo.description, route);
}

if (fix) console.log(`Updated frontmatter in ${fixed} file(s).`);
if (problems.length) {
	console.error(`SEO check found ${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
	process.exit(1);
}
console.log(`SEO check passed for ${Object.keys(PAGE_SEO).length} pages.`);
