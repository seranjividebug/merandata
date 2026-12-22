// Plain-text and Markdown summaries of the public site for AI systems (llms.txt, llms-full.txt).
// Everything here is read from the same data files that render the pages, so new services,
// industries, accelerators and case studies appear automatically. Nothing is written by hand.
import { HERO_SLIDES, INDUSTRIES, PILLARS, QLIK_BENEFITS, SERVICES, SERVICES_INTRO, TALEND, PLATFORM } from "./data";
import { accelerators } from "./accelerators";
import { ACCELERATOR_STACK } from "./acceleratorStack";
import { caseStudies, FEATURED_CASE_IDS } from "./caseStudies";
import { QLIK_CAPABILITIES, QLIK_JOURNEY, QLIK_OFFERINGS, QLIK_OVERVIEW, QLIK_TM } from "./qlikData";
import { ABOUT, COMPANY, addressLine } from "./company";
import { SITE, absoluteUrl } from "./seo";
import { SERVICE_PAGES, servicePath } from "./services";
import { PRIVACY_UPDATED, privacyText } from "./privacyData";
import { CAPABILITIES, ENGAGEMENT, HC_INSIGHTS_PATH, HC_PATH, OFFERINGS, SUMMARIES } from "./data/healthcare";

const TAGLINE = COMPANY.slogan;
const PUBLISHED = caseStudies.filter((c) => c.published);

const bullets = (items) => items.map((t) => `- ${t}`).join("\n");
const link = (label, path, note) => `- [${label}](${absoluteUrl(path)})${note ? `: ${note}` : ""}`;
const caseUrl = (c) => `/qlik/#case-${c.id}`;
const stack = (id) => (ACCELERATOR_STACK[id] ?? []).map((s) => s.label).join(", ");

/** Email, phone and address, only the ones that are confirmed in src/company.js. */
const contactLines = () => [
  COMPANY.email && `- Email: ${COMPANY.email}`,
  COMPANY.phone && `- Phone: ${COMPANY.phone}`,
  addressLine() && `- ${COMPANY.addressLabel}: ${addressLine()}`,
].filter(Boolean);

/** Concise overview with links (https://llmstxt.org format). */
export function buildLlmsTxt() {
  const featured = FEATURED_CASE_IDS.map((id) => PUBLISHED.find((c) => c.id === id)).filter(Boolean);
  return [
    `# ${SITE.name}`,
    "",
    `> ${ABOUT[0]}`,
    "",
    `${TAGLINE} ${ABOUT[1]}`,
    "",
    "## Services",
    `${SERVICES_INTRO.tagline} ${SERVICES_INTRO.lines[0]}`,
    "",
    bullets(SERVICES.map((s) => `${s.title} (${s.tagline}): ${s.short}`)),
    ...livePages().map((p) => link(`${p.title}: ${p.hero.h1}`, servicePath(p), p.seo.description)),
    "",
    "## Qlik Center of Excellence",
    link(QLIK_OVERVIEW.h1, "/qlik/", QLIK_OVERVIEW.description),
    `- Offerings: ${QLIK_OFFERINGS.map((o) => o.title).join(", ")}.`,
    `- Capabilities: ${QLIK_CAPABILITIES.map((c) => c.title).join("; ")}.`,
    link("Qlik Accelerators", "/qlik/#accelerators", accelerators.map((a) => a.title).join("; ")),
    "",
    "## Industries",
    ...INDUSTRIES.map((d) => link(d.tab, `/industries/${d.slug}/`, d.slug === "healthcare" ? SUMMARIES.industry : d.cardDesc)),
    "",
    "## Solutions",
    link("HC Insights", HC_INSIGHTS_PATH, SUMMARIES.hcInsights),
    "",
    `## Case study highlights (${PUBLISHED.length} published on the Qlik page)`,
    ...featured.map((c) => link(c.title, caseUrl(c), `${c.summary} (${c.highlight.value} ${c.highlight.label})`)),
    "",
    "## Contact",
    link("Contact", "/contact/", "Tell us about your business challenge or technology initiative."),
    ...contactLines(),
    "",
    "## Optional",
    link("Privacy Policy", "/privacy/", "what personal details we collect through the website and why"),
    link("Full site text for AI systems", "/llms-full.txt"),
    link("Sitemap", "/sitemap.xml"),
    "",
    `Trademarks: ${QLIK_TM}`,
    "",
  ].join("\n");
}

const section = (title, body) => `\n## ${title}\n\n${body}\n`;

/** Service pages that are published (drafts marked `noindex` are not listed for AI systems). */
const livePages = () => SERVICE_PAGES.filter((p) => !p.noindex);

function servicePageText(p) {
  const caps = p.sections.map((s) => [`#### ${s.title}`, ...s.cards.map((c) => [`**${c.n} · ${c.title}.** ${c.desc}`, bullets(c.bullets)].join("\n"))].join("\n\n")).join("\n\n");
  return [`### ${p.title} service page (${absoluteUrl(servicePath(p))})`, `**${p.hero.h1}**`, p.hero.support, ...p.hero.paragraphs, caps].filter(Boolean).join("\n\n");
}

function servicesText() {
  const intro = `**${SERVICES_INTRO.tagline}**\n\n${SERVICES_INTRO.lines.join("\n\n")}`;
  return [intro, ...SERVICES.map((s) => `### ${s.n} · ${s.title}: ${s.tagline}\n\n${s.desc}\n\n${bullets(s.items)}`), ...livePages().map(servicePageText)].join("\n\n");
}

function industriesText() {
  return INDUSTRIES.map((d) => [
    `### ${d.tab} (${absoluteUrl(`/industries/${d.slug}/`)})`, "", `${d.tagline}`, "", d.cardDesc, "",
    `**Industry challenges.** ${d.ch}`, "", `**Technology opportunities.** ${d.op}`, "", `**Our capabilities.** ${d.ca}`,
  ].join("\n")).join("\n\n");
}

function healthcareText() {
  const caps = CAPABILITIES.groups.flatMap((g) => g.items.map((c) => `- ${c.title} (${g.name}): ${c.headline}`)).join("\n");
  const stages = OFFERINGS.stages.map((s) => `- ${s.n} ${s.title}: ${s.description} Outcome: ${s.outcome}`).join("\n");
  const models = ENGAGEMENT.models.map((m) => `- ${m.title} (${m.time}): ${m.text}`).join("\n");
  return [`### Healthcare industry page (${absoluteUrl(HC_PATH)})`, "", SUMMARIES.industry, "", "**Engagement models**", models, "", `### HC Insights (${absoluteUrl(HC_INSIGHTS_PATH)})`, "", SUMMARIES.hcInsights, "", "**Capabilities**", caps, "", "**Four stages of delivery**", stages].join("\n");
}

function qlikText() {
  const offerings = QLIK_OFFERINGS.map((o, i) => `### ${o.title}\n\n${QLIK_JOURNEY[i].description} Outcome: ${QLIK_JOURNEY[i].outcome}\n\n${bullets(o.items)}`).join("\n\n");
  const caps = QLIK_CAPABILITIES.map((c) => `### ${c.title}\n\n${c.intro}\n\n${bullets(c.bullets)}`).join("\n\n");
  return [QLIK_OVERVIEW.intro, "", "### Offerings", "", offerings, "", "### Capabilities", "", caps].join("\n");
}

function acceleratorsText() {
  const items = accelerators.map((a) => [
    `### ${a.title}`, "", a.tagline, "", `Built with: ${stack(a.id)}`, "", `**Business challenge.** ${a.challenge}`, "",
    "**Solution**", bullets(a.solution), "", "**Key features**", bullets(a.features), "", "**Benefits**", bullets(a.benefits),
  ].join("\n")).join("\n\n");
  return `${bullets(QLIK_BENEFITS.map(([t, d]) => `${t}: ${d}`))}\n\n${items}`;
}

function casesText() {
  return PUBLISHED.map((c) => [
    `### ${c.title}`, "", `${c.category}. ${c.audience}. ${absoluteUrl(caseUrl(c))}`, "", c.summary, "",
    `Key numbers: ${c.stats.map((s) => `${s.value} ${s.label}`).join("; ")}`, "",
    "**Challenge**", bullets(c.challenge), "", "**Solution**", bullets(c.solution), "", "**Outcome**", bullets(c.outcome), "", "**Result**", bullets(c.result),
  ].join("\n")).join("\n\n");
}

/** Full plain text of every public section. */
export function buildLlmsFullTxt() {
  const slides = HERO_SLIDES.map((s) => `- ${s.title} (${s.tagline}): ${s.desc}`).join("\n");
  const platform = `Technology solutions and implementation capabilities that help organizations build, modernize, and operate data and analytics environments.\n\nCapabilities:\n${bullets(PLATFORM)}\n\nTalend frameworks:\n${bullets(TALEND)}`;
  return [
    `# ${SITE.name}: full site text`,
    "",
    `Source: ${SITE.url}. This file repeats the public content of the website as plain text for AI systems. Short version: ${absoluteUrl("/llms.txt")}`,
    section("About Meridanta", `${TAGLINE}\n\n${ABOUT.join("\n\n")}\n\n${bullets(PILLARS.map(([, t, d]) => `${t}: ${d}`))}`),
    section("Highlights", slides),
    section("Services", servicesText()),
    section("Industries", industriesText()),
    section("Healthcare and HC Insights", healthcareText()),
    section(`Qlik Center of Excellence (${absoluteUrl("/qlik/")})`, qlikText()),
    section("Qlik Accelerators", acceleratorsText()),
    section("Data Platforms & Cloud Solutions", platform),
    section(`Case studies (${PUBLISHED.length})`, casesText()),
    section("Contact", `Use the contact page at ${absoluteUrl("/contact/")} to describe your business challenge or technology initiative.${contactLines().length ? "\n\n" + contactLines().join("\n") : ""}`),
    section(`Privacy Policy (${absoluteUrl("/privacy/")}, last updated ${PRIVACY_UPDATED})`, privacyText()),
    section("Trademarks", QLIK_TM),
  ].join("\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
}
