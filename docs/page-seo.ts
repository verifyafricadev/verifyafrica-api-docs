import { OG_IMAGE } from "./site-seo";

/**
 * Per-page SEO metadata — the single source of truth for every docs page.
 *
 * - `title` is the page name. The site appends " | VerifyAfrica Docs" via
 *   `metadata.title` in zudoku.config.tsx, so do not repeat the brand here.
 * - `description` should be 110–160 characters so Google shows it in full.
 *   For MDX pages it must match the page's frontmatter `description`
 *   (`node scripts/check-seo.mjs --fix` syncs it).
 * - `parent` is the path of the page above this one; it drives the
 *   BreadcrumbList structured data.
 *
 * Every MDX page under `pages/` must have an entry, or `check-seo` fails.
 */
export type PageSeo = {
	title: string;
	description: string;
	keywords?: string[];
	image?: string;
	parent?: string;
	/** schema.org type for the page's main JSON-LD node. */
	schemaType?: "TechArticle" | "WebPage" | "CollectionPage";
};

const GOV = "/endpoints/overview/government-registry";

export const PAGE_SEO: Record<string, PageSeo> = {
	"/": {
		title: "VerifyAfrica API: KYC & Identity Verification",
		description:
			"Developer docs for the VerifyAfrica API: KYC, KYB, AML screening, document and face verification, and government registry checks across Africa.",
		keywords: [
			"VerifyAfrica API",
			"KYC API Africa",
			"identity verification API",
			"API authentication",
			"getting started",
		],
		schemaType: "WebPage",
	},
	"/webhooks": {
		title: "Webhooks",
		description:
			"Receive VerifyAfrica webhooks for completed and failed verifications and ongoing AML monitoring updates. Setup, payload shape, retries and examples.",
		keywords: [
			"webhooks",
			"verification.completed",
			"verification.failed",
			"webhook retries",
			"async verification",
			"sf.verification.status.changed",
			"ongoing monitoring webhook",
		],
		parent: "/",
	},
	"/errors": {
		title: "Error Codes",
		description:
			"Every VerifyAfrica API error code explained: what it means, whether to retry, and how charges apply to rejected requests and failed checks.",
		keywords: ["error codes", "API errors", "retryable errors", "HTTP status codes"],
		parent: "/",
	},
	"/mixed-verification": {
		title: "Mixed Verification",
		description:
			"Combine document, face, AML and registry checks in one hosted KYC flow with templates, per-step configuration, batch webhooks and per-step billing.",
		keywords: [
			"mixed verification",
			"multi-step KYC",
			"verification templates",
			"hosted verification flow",
			"batch webhooks",
		],
		parent: "/",
	},

	// Identity verification
	"/endpoints/overview/identity-verification": {
		title: "Identity Verification API",
		description:
			"Verify government-issued ID documents and run biometric face match and liveness checks across 47+ African countries with the VerifyAfrica API.",
		keywords: ["identity verification API", "document verification", "face match", "biometrics"],
		parent: "/",
		schemaType: "CollectionPage",
	},
	"/endpoints/id-document": {
		title: "Document Verification",
		description:
			"Verify passports, national ID cards and driver's licences via a hosted capture link or direct upload with the VerifyAfrica document verification API.",
		keywords: ["document verification API", "passport verification", "national ID verification", "driver's license verification"],
		parent: "/endpoints/overview/identity-verification",
	},
	"/endpoints/face-match": {
		title: "Facial Screening",
		description:
			"Run liveness detection and selfie-to-ID face match with the VerifyAfrica API, via a hosted capture link or direct image upload. Request and response examples.",
		keywords: ["face match API", "liveness detection", "selfie verification", "biometric verification"],
		parent: "/endpoints/overview/identity-verification",
	},

	// Compliance & screening
	"/endpoints/overview/compliance-screening": {
		title: "Compliance & Screening API",
		description:
			"Screen people and companies against sanctions lists, PEP databases and adverse media, and run KYB registry checks with the VerifyAfrica compliance API.",
		keywords: ["AML screening API", "KYB API", "sanctions screening", "PEP screening", "compliance"],
		parent: "/",
		schemaType: "CollectionPage",
	},
	"/endpoints/aml-screening": {
		title: "AML Screening",
		description:
			"Screen individuals against global sanctions lists, PEP databases and adverse media with the VerifyAfrica AML API, plus ongoing monitoring in Live.",
		keywords: ["AML screening API", "sanctions screening", "PEP check", "adverse media", "ongoing AML monitoring"],
		parent: "/endpoints/overview/compliance-screening",
	},
	"/endpoints/business-aml-screening": {
		title: "Business AML Screening",
		description:
			"Screen companies against global sanctions lists and adverse media with the VerifyAfrica Business AML API, with optional ongoing monitoring in Live.",
		keywords: ["business AML screening", "corporate sanctions screening", "KYB AML", "adverse media", "ongoing business monitoring"],
		parent: "/endpoints/overview/compliance-screening",
	},
	"/endpoints/kyb-screening": {
		title: "KYB - Know Your Business",
		description:
			"Run Know Your Business checks with the VerifyAfrica KYB API: company search, registry documents and document purchase across Africa.",
		keywords: ["KYB API", "know your business", "company verification", "corporate registry"],
		parent: "/endpoints/overview/compliance-screening",
	},

	// Address verification
	"/endpoints/overview/address-verification": {
		title: "Address Verification API",
		description:
			"Verify customer residential addresses across Africa with proof-of-address checks via hosted link or direct upload using the VerifyAfrica API.",
		keywords: ["address verification API", "proof of address", "address validation Africa"],
		parent: "/",
		schemaType: "CollectionPage",
	},
	"/endpoints/address-verification": {
		title: "Address Verification",
		description:
			"Verify proof of address documents such as utility bills and bank statements via hosted link or direct upload. VerifyAfrica API request and response examples.",
		keywords: ["proof of address verification", "utility bill verification", "address check API"],
		parent: "/endpoints/overview/address-verification",
	},

	// Risk & crypto
	"/endpoints/overview/risk-crypto": {
		title: "Risk & Crypto Screening API",
		description:
			"Score identity fraud risk and screen cryptocurrency wallets for sanctions exposure and illicit activity with the VerifyAfrica risk and crypto APIs.",
		keywords: ["fraud risk API", "crypto wallet screening", "blockchain compliance", "risk scoring"],
		parent: "/",
		schemaType: "CollectionPage",
	},
	"/endpoints/risk-assessment": {
		title: "Risk Assessment",
		description:
			"Get a fraud and identity risk score for an individual from their identity data with the VerifyAfrica Risk Assessment API. Fields, scores and examples.",
		keywords: ["risk assessment API", "fraud score", "identity risk scoring"],
		parent: "/endpoints/overview/risk-crypto",
	},
	"/endpoints/crypto-wallet-screening": {
		title: "Crypto Wallet Screening",
		description:
			"Screen crypto wallet addresses for sanctions exposure, darknet activity and illicit fund sources with the VerifyAfrica wallet screening API.",
		keywords: ["crypto wallet screening", "blockchain AML", "wallet risk", "crypto AML"],
		parent: "/endpoints/overview/risk-crypto",
	},

	// Government registry
	[GOV]: {
		title: "Government Registry Checks API",
		description:
			"Verify IDs against official government databases in Nigeria, Ghana, Kenya, South Africa, Côte d'Ivoire and the US: BVN, NIN, CAC, KRA PIN, SSN and more.",
		keywords: ["government registry API", "ID lookup API", "BVN NIN verification", "official ID verification"],
		parent: "/",
		schemaType: "CollectionPage",
	},
	[`${GOV}/nigeria`]: {
		title: "Nigeria Identity Verification API",
		description:
			"Nigerian KYC endpoints: verify BVN, NIN, virtual NIN, phone numbers, passports and CAC company records against official registries with VerifyAfrica.",
		keywords: ["Nigeria KYC API", "BVN verification", "NIN verification", "CAC lookup"],
		parent: GOV,
		schemaType: "CollectionPage",
	},
	"/endpoints/ng-bvn-verification": {
		title: "Nigeria BVN Verification",
		description:
			"Verify Nigerian Bank Verification Numbers (BVN) against NIBSS records with the VerifyAfrica API. Request fields, sandbox test BVNs and response examples.",
		keywords: ["BVN verification API", "Nigeria BVN", "NIBSS", "bank verification number"],
		parent: `${GOV}/nigeria`,
	},
	"/endpoints/ng-nin-verification": {
		title: "Nigeria NIN Verification",
		description:
			"Verify Nigerian National Identification Numbers (NIN) against the NIMC database with the VerifyAfrica API. Request fields, sandbox IDs and responses.",
		keywords: ["NIN verification API", "Nigeria NIN", "NIMC lookup"],
		parent: `${GOV}/nigeria`,
	},
	"/endpoints/ng-virtual-nin-verification": {
		title: "Nigeria Virtual NIN Verification",
		description:
			"Verify Nigerian virtual NIN (vNIN) tokens issued by NIMC with the VerifyAfrica API. Request fields, sandbox test values and response examples.",
		keywords: ["virtual NIN", "vNIN verification", "NIMC", "Nigeria KYC"],
		parent: `${GOV}/nigeria`,
	},
	"/endpoints/ng-advanced-phone-number-verification": {
		title: "Nigeria Phone Number Verification",
		description:
			"Verify Nigerian phone numbers with advanced carrier and identity validation using the VerifyAfrica API. Request fields, sandbox values and responses.",
		keywords: ["Nigeria phone verification API", "phone number KYC", "carrier lookup"],
		parent: `${GOV}/nigeria`,
	},
	"/endpoints/ng-phone-number-lookup": {
		title: "Nigeria Phone Number Lookup",
		description:
			"Look up subscriber identity details linked to a Nigerian phone number with the VerifyAfrica API. Request fields, sandbox values and response examples.",
		keywords: ["Nigeria phone lookup", "subscriber lookup API", "phone number identity"],
		parent: `${GOV}/nigeria`,
	},
	"/endpoints/ng-cac-lookup": {
		title: "Nigeria CAC Company Lookup",
		description:
			"Look up Nigerian company records from the Corporate Affairs Commission (CAC) by RC number with the VerifyAfrica API for KYB and onboarding.",
		keywords: ["CAC lookup API", "Nigeria company search", "RC number verification", "KYB Nigeria"],
		parent: `${GOV}/nigeria`,
	},
	"/endpoints/ng-passport-verification": {
		title: "Nigeria Passport Verification",
		description:
			"Verify Nigerian international passport numbers against Nigeria Immigration Service (NIS) records with the VerifyAfrica API. Fields and examples.",
		keywords: ["Nigeria passport verification", "NIS passport check", "passport API"],
		parent: `${GOV}/nigeria`,
	},
	[`${GOV}/ghana`]: {
		title: "Ghana Identity Verification API",
		description:
			"Ghanaian KYC endpoints: look up passports, voter ID cards, SSNIT numbers and DVLA driver's licences against official registries with VerifyAfrica.",
		keywords: ["Ghana KYC API", "Ghana ID verification", "SSNIT lookup", "voter ID Ghana"],
		parent: GOV,
		schemaType: "CollectionPage",
	},
	"/endpoints/gh-passport-lookup": {
		title: "Ghana Passport Lookup",
		description:
			"Look up Ghanaian international passport records with the VerifyAfrica API to confirm passport holder identity. Request fields, sandbox values and responses.",
		keywords: ["Ghana passport verification", "passport lookup API"],
		parent: `${GOV}/ghana`,
	},
	"/endpoints/gh-voter-card-lookup": {
		title: "Ghana Voter ID Card Lookup",
		description:
			"Look up Ghanaian voter ID card records from the Electoral Commission with the VerifyAfrica API. Request fields, sandbox values and response examples.",
		keywords: ["Ghana voter ID verification", "voter card lookup API", "Electoral Commission Ghana"],
		parent: `${GOV}/ghana`,
	},
	"/endpoints/gh-ssnit-lookup": {
		title: "Ghana SSNIT Lookup",
		description:
			"Look up Ghana Social Security and National Insurance Trust (SSNIT) records with the VerifyAfrica API. Request fields, sandbox values and responses.",
		keywords: ["SSNIT verification", "Ghana social security lookup"],
		parent: `${GOV}/ghana`,
	},
	"/endpoints/gh-drivers-license-lookup": {
		title: "Ghana Driver's Licence Lookup",
		description:
			"Look up Ghanaian driver's licence records from the DVLA registry with the VerifyAfrica API. Request fields, sandbox values and response examples.",
		keywords: ["Ghana driver's license verification", "DVLA lookup API"],
		parent: `${GOV}/ghana`,
	},
	[`${GOV}/kenya`]: {
		title: "Kenya Identity Verification API",
		description:
			"Kenyan KYC endpoints: look up national IDs, passports, phone numbers and KRA PINs against official registries with the VerifyAfrica API.",
		keywords: ["Kenya KYC API", "Kenya ID verification", "KRA PIN verification"],
		parent: GOV,
		schemaType: "CollectionPage",
	},
	"/endpoints/ke-passport-lookup": {
		title: "Kenya Passport Lookup",
		description:
			"Look up Kenyan international passport records from immigration registries with the VerifyAfrica API. Request fields, sandbox values and responses.",
		keywords: ["Kenya passport verification", "passport lookup API"],
		parent: `${GOV}/kenya`,
	},
	"/endpoints/ke-national-id-lookup": {
		title: "Kenya National ID Lookup",
		description:
			"Look up Kenyan national ID records from the National Registration Bureau with the VerifyAfrica API. Request fields, sandbox values and responses.",
		keywords: ["Kenya national ID verification", "Kenya KYC"],
		parent: `${GOV}/kenya`,
	},
	"/endpoints/ke-phone-number-lookup": {
		title: "Kenya Phone Number Lookup",
		description:
			"Look up subscriber identity details linked to a Kenyan phone number with the VerifyAfrica API. Request fields, sandbox values and response examples.",
		keywords: ["Kenya phone lookup", "subscriber lookup API"],
		parent: `${GOV}/kenya`,
	},
	"/endpoints/ke-tax-pin-verification": {
		title: "Kenya KRA PIN Verification",
		description:
			"Verify Kenya Revenue Authority (KRA) Personal Identification Numbers with the VerifyAfrica API. Request fields, sandbox values and responses.",
		keywords: ["KRA PIN verification", "Kenya tax PIN", "KRA PIN checker API"],
		parent: `${GOV}/kenya`,
	},
	[`${GOV}/south-africa`]: {
		title: "South Africa Identity Verification API",
		description:
			"South African KYC endpoints: verify SA ID numbers against the Department of Home Affairs registry with the VerifyAfrica government registry API.",
		keywords: ["South Africa KYC API", "SA ID verification", "Home Affairs"],
		parent: GOV,
		schemaType: "CollectionPage",
	},
	"/endpoints/za-said-verification": {
		title: "South Africa ID Verification",
		description:
			"Verify South African ID numbers against the Department of Home Affairs (DHA) registry with the VerifyAfrica API. Request fields, sandbox values and responses.",
		keywords: ["South Africa ID verification", "SA ID number check", "Home Affairs verification"],
		parent: `${GOV}/south-africa`,
	},
	[`${GOV}/cote-divoire`]: {
		title: "Côte d'Ivoire Identity Verification API",
		description:
			"Ivorian KYC endpoints: verify Côte d'Ivoire national ID (CNI) and residence card records against the government registry with VerifyAfrica.",
		keywords: ["Côte d'Ivoire KYC", "Ivory Coast ID verification", "CNI verification"],
		parent: GOV,
		schemaType: "CollectionPage",
	},
	"/endpoints/ci-national-id-lookup": {
		title: "Côte d'Ivoire National ID Lookup",
		description:
			"Verify Ivorian national identity card (CNI) records against the Côte d'Ivoire government registry with the VerifyAfrica API. Fields and examples.",
		keywords: ["Côte d'Ivoire national ID", "CNI verification", "Ivory Coast ID lookup"],
		parent: `${GOV}/cote-divoire`,
	},
	"/endpoints/ci-residence-card-lookup": {
		title: "Côte d'Ivoire Residence Card Lookup",
		description:
			"Verify Ivorian residence card (carte de résident) records against the Côte d'Ivoire government registry with the VerifyAfrica API.",
		keywords: ["Côte d'Ivoire residence card", "carte de résident", "Ivory Coast residence permit"],
		parent: `${GOV}/cote-divoire`,
	},
	[`${GOV}/united-states`]: {
		title: "United States Identity Verification API",
		description:
			"US KYC endpoints: verify Social Security Numbers (SSN) against the holder's name, date of birth and phone number with the VerifyAfrica API.",
		keywords: ["US KYC API", "SSN verification", "United States identity verification"],
		parent: GOV,
		schemaType: "CollectionPage",
	},
	"/endpoints/us-ssn-verification": {
		title: "United States SSN Verification",
		description:
			"Verify US Social Security Numbers against the holder's name, date of birth and phone number with the VerifyAfrica API. Fields, sandbox values and examples.",
		keywords: ["SSN verification API", "Social Security Number check", "US identity verification"],
		parent: `${GOV}/united-states`,
	},

	// API reference (generated from config/routes.oas.json)
	"/api": {
		title: "API Reference",
		description:
			"Interactive VerifyAfrica API reference: authentication, endpoints, request and response schemas, and a live playground for every verification type.",
		keywords: ["VerifyAfrica API reference", "OpenAPI", "REST API", "API playground"],
		parent: "/",
		schemaType: "WebPage",
	},
	"/api/public-verification-detail": {
		title: "Get Verification Detail API",
		description:
			"Retrieve a VerifyAfrica verification by ID: status, sanitized results and proofs. GET endpoint reference with schemas and a live playground.",
		keywords: ["get verification API", "verification status", "poll verification result"],
		parent: "/api",
	},
	"/api/single-identity-verification": {
		title: "Identity Verification API Reference",
		description:
			"API reference for document verification and facial screening requests: endpoints, request bodies, response schemas and a live playground.",
		keywords: ["identity verification API reference", "document verification endpoint"],
		parent: "/api",
	},
	"/api/single-compliance-screening": {
		title: "Compliance Screening API Reference",
		description:
			"API reference for AML, Business AML and KYB screening requests in hosted link and direct mode: endpoints, schemas and a live playground.",
		keywords: ["AML API reference", "KYB API reference", "screening endpoint"],
		parent: "/api",
	},
	"/api/single-address-verification": {
		title: "Address Verification API Reference",
		description:
			"API reference for VerifyAfrica address verification requests: endpoint, request body, response schemas and a live playground.",
		keywords: ["address verification API reference"],
		parent: "/api",
	},
	"/api/single-risk-crypto": {
		title: "Risk & Crypto API Reference",
		description:
			"API reference for risk assessment and crypto wallet screening requests: endpoints, request bodies, response schemas and a live playground.",
		keywords: ["crypto wallet screening API reference", "risk assessment API reference"],
		parent: "/api",
	},
	"/api/single-gov-nigeria": {
		title: "Nigeria Registry API Reference",
		description:
			"API reference for Nigerian government registry checks: BVN, NIN, vNIN, phone, passport and CAC lookups with schemas and a live playground.",
		keywords: ["BVN API", "NIN API", "CAC API", "Nigeria registry API"],
		parent: "/api",
	},
	"/api/single-gov-ghana": {
		title: "Ghana Registry API Reference",
		description:
			"API reference for Ghanaian government registry checks: passport, voter ID, SSNIT and driver's licence lookups with schemas and a live playground.",
		keywords: ["Ghana ID API", "SSNIT API", "Ghana registry API"],
		parent: "/api",
	},
	"/api/single-gov-kenya": {
		title: "Kenya Registry API Reference",
		description:
			"API reference for Kenyan government registry checks: national ID, passport, phone and KRA PIN lookups with schemas and a live playground.",
		keywords: ["Kenya ID API", "KRA PIN API", "Kenya registry API"],
		parent: "/api",
	},
	"/api/single-gov-south-africa": {
		title: "South Africa Registry API Reference",
		description:
			"API reference for South African government registry checks: SA ID number verification with request schemas, responses and a live playground.",
		keywords: ["SA ID API", "South Africa registry API"],
		parent: "/api",
	},
	"/api/single-gov-cote-divoire": {
		title: "Côte d'Ivoire Registry API Reference",
		description:
			"API reference for Côte d'Ivoire government registry checks: national ID and residence card lookups with schemas and a live playground.",
		keywords: ["Côte d'Ivoire ID API", "Ivory Coast registry API"],
		parent: "/api",
	},
	"/api/single-gov-united-states": {
		title: "United States Registry API Reference",
		description:
			"API reference for US government registry checks: SSN verification with request schemas, response schemas and a live playground.",
		keywords: ["SSN API", "US registry API"],
		parent: "/api",
	},
	"/api/webhooks": {
		title: "Webhook Events API Reference",
		description:
			"Schemas for every webhook VerifyAfrica sends: event names, verification types, statuses and payload fields, with examples you can test against.",
		keywords: ["webhook schema", "webhook payload", "verification events"],
		parent: "/api",
	},
	"/api/mixed-verification": {
		title: "Mixed Verification API Reference",
		description:
			"API reference for mixed verification: templates, hosted multi-step sessions, step submission and availability catalogue, with a live playground.",
		keywords: ["mixed verification API", "verification templates API", "KYC session API"],
		parent: "/api",
	},
};

export function normalizePath(pathname: string): string {
	return pathname.replace(/\/+$/, "") || "/";
}

export function getPageSeo(pathname: string): PageSeo | undefined {
	return PAGE_SEO[normalizePath(pathname)];
}

export function getPageOgImage(page: PageSeo): string {
	return page.image ?? OG_IMAGE;
}

/** Root-to-page trail, e.g. Home → Government Registry → Nigeria → BVN. */
export function getBreadcrumbs(
	pathname: string,
): Array<{ path: string; title: string }> {
	const trail: Array<{ path: string; title: string }> = [];
	const seen = new Set<string>();
	let current: string | undefined = normalizePath(pathname);
	while (current && !seen.has(current)) {
		seen.add(current);
		const page: PageSeo | undefined = PAGE_SEO[current];
		if (!page) break;
		trail.unshift({ path: current, title: current === "/" ? "Docs" : page.title });
		current = page.parent;
	}
	return trail;
}
