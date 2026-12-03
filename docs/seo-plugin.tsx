import type { ZudokuPlugin } from "zudoku";
import {
	COMPANY_URL,
	LOGO_IMAGE,
	OG_IMAGE_HEIGHT,
	OG_IMAGE_WIDTH,
	SITE_DESCRIPTION,
	SITE_KEYWORDS,
	SITE_NAME,
	SITE_TITLE,
	SITE_URL,
	SUPPORT_EMAIL,
	THEME_COLOR,
} from "./site-seo";
import {
	getBreadcrumbs,
	getPageOgImage,
	getPageSeo,
	normalizePath,
	type PageSeo,
} from "./page-seo";

const ORG_ID = `${COMPANY_URL}/#organization`;
/**
 * unhead keeps the lower-weight tag when two share a key, so "high" lets our
 * <title>/<meta description> replace the ones Zudoku derives from the OpenAPI
 * spec on /api pages (which are long markdown blobs, not search snippets).
 * Spread as a plain object because React's JSX types don't know this prop.
 */
const OVERRIDE: Record<string, string> = { tagPriority: "high" };
const WEBSITE_ID = `${SITE_URL}/#website`;

function buildKeywords(pageKeywords?: string[]): string {
	return [...new Set([...(pageKeywords ?? []), ...SITE_KEYWORDS])].join(", ");
}

function absoluteUrl(path: string): string {
	// Matches the canonical link Zudoku emits (no trailing slash on the root).
	return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

function buildJsonLd(path: string, page: PageSeo, ogImage: string) {
	const url = absoluteUrl(path);
	const crumbs = getBreadcrumbs(path);

	const graph: Record<string, unknown>[] = [
		{
			"@type": "Organization",
			"@id": ORG_ID,
			name: SITE_NAME,
			url: COMPANY_URL,
			logo: `${SITE_URL}${LOGO_IMAGE}`,
			contactPoint: {
				"@type": "ContactPoint",
				contactType: "technical support",
				email: SUPPORT_EMAIL,
			},
		},
		{
			"@type": "WebSite",
			"@id": WEBSITE_ID,
			url: SITE_URL,
			name: SITE_TITLE,
			description: SITE_DESCRIPTION,
			inLanguage: "en",
			publisher: { "@id": ORG_ID },
		},
		{
			"@type": page.schemaType ?? "TechArticle",
			"@id": `${url}#page`,
			url,
			name: page.title,
			headline: page.title,
			description: page.description,
			inLanguage: "en",
			image: ogImage,
			keywords: page.keywords?.join(", "),
			isPartOf: { "@id": WEBSITE_ID },
			publisher: { "@id": ORG_ID },
			...(page.schemaType === undefined || page.schemaType === "TechArticle"
				? { author: { "@id": ORG_ID }, proficiencyLevel: "Expert" }
				: {}),
			...(crumbs.length > 1 ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
		},
	];

	if (crumbs.length > 1) {
		graph.push({
			"@type": "BreadcrumbList",
			"@id": `${url}#breadcrumb`,
			itemListElement: crumbs.map((crumb, index) => ({
				"@type": "ListItem",
				position: index + 1,
				name: crumb.title,
				item: absoluteUrl(crumb.path),
			})),
		});
	}

	return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * Adds Open Graph, Twitter card, JSON-LD structured data, manifest and icon
 * tags to every page listed in PAGE_SEO. Zudoku itself emits <title>,
 * meta description (from frontmatter) and the canonical link.
 */
export const seoPlugin: ZudokuPlugin = {
	getHead: ({ location }) => {
		const path = normalizePath(location.pathname);
		const page = getPageSeo(path);

		const common = (
			<>
				<link rel="manifest" href="/manifest.json" />
				<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
				<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
				<meta name="theme-color" content={THEME_COLOR} />
			</>
		);

		if (!page) {
			return common;
		}

		const ogTitle = path === "/" ? page.title : `${page.title} | ${SITE_TITLE}`;
		const canonicalUrl = absoluteUrl(path);
		const ogImage = `${SITE_URL}${getPageOgImage(page)}`;
		const imageAlt = `${SITE_NAME} developer documentation`;
		const jsonLd = JSON.stringify(buildJsonLd(path, page, ogImage));

		const isApiReference = path === "/api" || path.startsWith("/api/");

		return (
			<>
				{common}
				{isApiReference && (
					<>
						<title {...OVERRIDE}>{page.title}</title>
						<meta {...OVERRIDE} name="description" content={page.description} />
					</>
				)}
				<meta name="keywords" content={buildKeywords(page.keywords)} />
				<meta name="author" content={SITE_NAME} />
				<meta property="og:type" content={path === "/" ? "website" : "article"} />
				<meta property="og:locale" content="en_US" />
				<meta property="og:site_name" content={SITE_TITLE} />
				<meta property="og:url" content={canonicalUrl} />
				<meta property="og:title" content={ogTitle} />
				<meta property="og:description" content={page.description} />
				<meta property="og:image" content={ogImage} />
				<meta property="og:image:type" content="image/png" />
				<meta property="og:image:width" content={String(OG_IMAGE_WIDTH)} />
				<meta property="og:image:height" content={String(OG_IMAGE_HEIGHT)} />
				<meta property="og:image:alt" content={imageAlt} />
				<meta name="twitter:card" content="summary_large_image" />
				<meta name="twitter:title" content={ogTitle} />
				<meta name="twitter:description" content={page.description} />
				<meta name="twitter:image" content={ogImage} />
				<meta name="twitter:image:alt" content={imageAlt} />
				<script type="application/ld+json">{jsonLd}</script>
			</>
		);
	},
};
