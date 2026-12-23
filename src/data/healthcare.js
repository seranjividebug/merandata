// All copy, figures and switches for the two healthcare pages:
//   /industries/healthcare/   and   /solutions/hc-insights/
// Edit here; the components only lay it out.
//
// SOURCES (see docs/HEALTHCARE_CLAIMS.md for the full list):
//   DOCX  = "HC insights Meridanta Content 1.docx"  (approved copy, used word for word where marked)
//   FQHC  = "US Healthcare Digital Transformation Case Study.pdf"
//   DECK  = the two sales decks (only their reusable healthcare content; no prospect names)
// Never add prospect names, client names or SightSpectrum company statistics here.

/** Switches for two optional sections. Accelerators is still off: its final content has not arrived. */
export const showAccelerators = false;
export const showProvenOutcomes = true;

export const HC_PATH = "/industries/healthcare/";
export const HC_INSIGHTS_PATH = "/solutions/hc-insights/";

// ---------------------------------------------------------------------------------------------------------
// Figures. Every number the pages show is listed here, so it can be checked before launch.
// Figures are those of the FQHC case study.
// ---------------------------------------------------------------------------------------------------------
export const METRICS = {
  sourceSystems: { value: "3", label: "integrated source systems" },
  pharmacyLocations: { value: "10", label: "pharmacy locations consolidated" },
  dataVolume: { value: "2 TB", label: "enterprise data integrated" },
};

// ---------------------------------------------------------------------------------------------------------
// Photography (files in public/images/healthcare/, see CREDITS.md there). Sizes come from manifest.json.
// ---------------------------------------------------------------------------------------------------------
export const IMG_DIR = "/images/healthcare/";

// ---------------------------------------------------------------------------------------------------------
// PAGE 1: /industries/healthcare/
// ---------------------------------------------------------------------------------------------------------
export const HERO = {
  label: "HC INSIGHTS – HEALTHCARE DATA & ANALYTICS",
  h1: "HC Insights: Unified Healthcare Data, Analytics and Intelligence Platform",
  sub: "HC Insights brings clinical, pharmacy and financial data together into a unified platform. Meridanta's healthcare analytics solution helps organizations improve data visibility, streamline reporting, and make informed decisions through interactive dashboards and actionable insights.",
};

/** FQHC current-state slide, written generically. */
export const PROBLEM = {
  title: "Why healthcare reporting stalls",
  support: "Four gaps that keep leaders from one trusted view.",
  handoff: "There's a better way to see it all.",
  shorts: ["Separate systems", "Manual reporting", "Inconsistent locations", "Slow regulatory reports"],
  statements: [
    "Data sits in separate EHR, pharmacy and finance systems.",
    "Reporting depends on manual effort and a few experts.",
    "Every location reports in its own way.",
    "Regulatory reports such as 340B and FPAR take days to prepare.",
  ],
};

/** The five stages of the scroll story (DECK: Healthcare Intelligence & Decision Support Platform). */
export const STORY = {
  title: "From scattered data to one view",
  intro: "HC Insights follows one path, from the systems you already run to the dashboards your leaders use.",
  stages: [
    { id: "sources", n: "01", title: "Data Sources", text: "Patients, providers, drugs, vaccines, scripts, payroll, finance and HR data, read from the systems that already hold it.", chips: ["Patients", "Providers", "Drugs", "Vaccines", "Scripts", "Payroll", "Finance", "HR"] },
    { id: "integration", n: "02", title: "Data Integration", text: "Data is ingested, standardised and validated, and the loads are orchestrated on a schedule you can monitor.", chips: ["Ingest", "Standardise", "Validate", "Orchestrate"] },
    { id: "hub", n: "03", title: "Data Hub", text: "One centralised store of healthcare data, curated in Bronze, Silver and Gold layers.", chips: ["Bronze", "Silver", "Gold"] },
    { id: "model", n: "04", title: "Semantic Model", text: "One set of business measures, so a number means the same thing in every report.", chips: ["Reusable logic", "Consistent measures"] },
    { id: "analytics", n: "05", title: "Analytics & Decision Support", text: "Financial and operational analytics and executive dashboards, ready for role-based use from leadership to provider level.", chips: ["Financial", "Operational", "Executive"] },
  ],
};

/** Four dashboard areas (DECK: Four Potential Areas of Business Value, rewritten without client names). */
export const LEADERS = {
  title: "What leaders see",
  intro: "Four views of the organisation, built on the same trusted data.",
  note: "Illustrative dashboards with sample values.",
  tabs: [
    { id: "revenue", label: "Revenue", title: "Revenue performance", bullets: ["Payer mix and reimbursement across facilities and clinics.", "Denials, underpayments and collection trends in one place.", "Charge capture gaps and revenue exceptions surfaced early."] },
    { id: "financial", label: "Financial", title: "Financial performance", bullets: ["Budget against actuals by department and facility, with variance analysis.", "Revenue, expense, margin and labour cost by service line.", "Rolling forecasts and a consolidated return view for new investments."] },
    { id: "operational", label: "Operational", title: "Operational performance", bullets: ["Cross-facility visibility of volumes, throughput and capacity.", "Departmental productivity compared on one consistent basis.", "Bottlenecks that show up while there is still time to act."] },
    { id: "quality", label: "Quality & outcomes", title: "Quality and outcomes", bullets: ["Readmissions, quality indicators and patient experience tracked together.", "Patient volumes linked to financial outcomes.", "Resource utilisation and overall performance by facility."] },
  ],
};

export const TEASER = {
  title: "HC Insights",
  text: "HC Insights brings clinical, pharmacy and financial data together into one platform.",
  text2: "It works alongside your existing systems, so your core applications stay as they are.",
  cta: "Explore HC Insights",
};

/**
 * Anonymised case cards. Client names are never shown. Behind `showProvenOutcomes`.
 */
export const OUTCOMES = {
  title: "Proven outcomes",
  intro: "Selected healthcare data and analytics work, described without client names.",
  cases: [
    { id: "fqhc-data-hub", client: "A Federally Qualified Health Center in the US", title: "Enterprise data hub",
      challenge: "Clinical, pharmacy, dental, HR and finance data sat in separate systems, siloed by location, so leadership had no unified patient view.",
      built: "An enterprise data hub on Microsoft BI technologies that integrates EMR, pharmacy, dental, HR and finance data, consolidates pharmacy data from multiple locations and enables self-service analytics through Power BI and Tabular Models.",
      result: "A single, trusted source of enterprise data, unified patient and operational reporting, faster access to insights and automated regulatory reporting.",
      tech: ["Microsoft BI", "Power BI", "Tabular Models"],
      figures: [METRICS.sourceSystems, METRICS.pharmacyLocations, METRICS.dataVolume] },
    { id: "hcp-360", client: "A US life-sciences company", title: "HCP 360 data platform",
      challenge: "No unified 360-degree view of healthcare professionals; manual data gathering delayed insights and weakened targeting.",
      built: "A multi-source platform that consolidates clinical, research, payment, social and geo-location data in a Snowflake warehouse, with scalable ETL pipelines on AWS and a nightly automated refresh.",
      result: "Automated pipelines replace manual work, and a complete HCP profile is available in a single, daily-refreshed dashboard.",
      tech: ["Snowflake", "AWS Glue", "AWS Lambda", "Amazon S3"] },
    { id: "patient-journey", client: "A US healthcare provider", title: "Patient journey and cohort analytics",
      challenge: "Customised Salesforce data had quality gaps and no consistent KPI definitions across teams, while patient-level privacy had to be kept.",
      built: "Incremental ingestion into SQL Server, a dimensional warehouse and a governed Power BI semantic model with standard measures, filters and drill-downs.",
      result: "One governed source for reporting, repeatable cohort analysis including 30, 60 and 90-day tracking, and self-service dashboards with controlled metrics.",
      tech: ["Salesforce", "SQL Server", "Power BI"] },
    { id: "ai-survey", client: "A US healthcare organisation", title: "AI-powered patient survey and pathology platform",
      challenge: "Legacy questionnaires needed a modern web stack, and manual entry of complex pathology reports slowed everything down.",
      built: "A metadata-driven survey engine with save-and-resume links, and serverless Google Cloud services that use OCR and Gemini to pre-fill questionnaires from uploaded pathology reports.",
      result: "Less data entry for patients, a faster turnaround, a 10-year follow-up pipeline and research-ready data for longitudinal analysis.",
      tech: ["React", "Google Cloud", "Gemini AI", "BigQuery"] },
    { id: "legacy-migration", client: "A leading dental healthcare company", title: "Legacy data migration and transformation",
      challenge: "A legacy system was costly to maintain and a risk for sensitive patient and supply-chain data.",
      built: "A secure migration to an in-house platform with a new healthcare data model and Power BI reporting for leadership.",
      result: "Lower maintenance cost, better data security and faster, data-driven decisions.",
      tech: ["Power BI", "SQL Server"] },
  ],
};

export const ENGAGEMENT = {
  title: "How we work together",
  intro: "Four ways to start, from a clear plan to an extended team.",
  models: [
    { n: "01", title: "Assessment & Roadmap", time: "2 to 3 weeks", text: "Identify the right solution and build a clear, value-driven plan: current-state and data assessment, baseline KPIs, proposed architecture and a business case." },
    { n: "02", title: "Outcome-linked Proof of Concept", time: "3 to 4 weeks", text: "Validate the solution on one defined business use case, against an agreed baseline, before committing to a larger deployment." },
    { n: "03", title: "Use-case Implementation", time: "Phased, as agreed", text: "Deploy a production-ready solution for a clearly defined business need, with ongoing support and enhancement." },
    { n: "04", title: "Augment your Data & AI Team", time: "Flexible", text: "Extend your team with healthcare analytics talent to accelerate delivery and advance your data and AI initiatives." },
  ],
};

export const TRUST = {
  title: "Built for sensitive data",
  statements: [
    { title: "HIPAA-aware delivery", text: "We design and run healthcare data work with patient privacy in mind, and keep access to protected data to the people who need it." },
    { title: "Data quality and governance", text: "Validation checks, shared definitions and business rules, so reports can be trusted." },
    { title: "Role-based access", text: "Dashboards and data are shared by role, from leadership to provider level." },
  ],
};

export const CTA = { title: "Let’s talk about your healthcare data goals", text: "Tell us what you want to see in your data. A Meridanta expert will suggest the right next step.", button: "Talk to Our Team" };

// ---------------------------------------------------------------------------------------------------------
// PAGE 2: /solutions/hc-insights/   (DOCX, word for word)
// ---------------------------------------------------------------------------------------------------------
export const HC = {
  label: "HC INSIGHTS – HEALTHCARE DATA & ANALYTICS",
  h1: "HC Insights: Unified Healthcare Data, Analytics and Intelligence Platform",
  text: "HC Insights brings clinical, pharmacy and financial data together into a unified platform. Meridanta's healthcare analytics solution helps organizations improve data visibility, streamline reporting, and make informed decisions through interactive dashboards and actionable insights.",
  panel: ["Healthcare Data Integration", "Analytics Engine", "Reporting & Insights", "Trusted Data Foundation"],
  panelCore: "Unified Data Platform",
};

export const CAPABILITIES = {
  title: "HC Insights Capabilities",
  intro: "From consolidating healthcare data to delivering actionable insights, here is how HC Insights connects data and analytics across your organization.",
  groups: [
    { name: "Data Integration", items: [
      { n: "01", title: "Data Replication", headline: "Move data from multiple source systems into a centralized ODS layer.", art: "replication",
        bullets: ["Uses SQL Server Agent jobs to execute SSIS packages on a scheduled (overnight) basis.", "Extracts and loads data from pharmacy, clinical and other source systems.", "Creates a centralized ODS layer for further processing."] },
      { n: "02", title: "SSIS ETL", headline: "Transform raw data into meaningful, analytics-ready information.", art: "etl",
        bullets: ["Applies business and data transformation rules using SSIS.", "Cleanses, standardizes and integrates data across sources.", "Loads curated data into the analytics database for reporting and insights."] },
      { n: "03", title: "Data Quality & Governance", headline: "Ensure reliable, consistent and well-governed healthcare data.", art: "quality",
        bullets: ["Performs data validation and quality checks to ensure accuracy and completeness.", "Enforces data standards, business rules and consistent definitions.", "Provides trusted and compliant data for enterprise reporting and decision-making."] },
    ] },
    { name: "Analytics", items: [
      { n: "04", title: "Visualization & Dashboards", headline: "Turn healthcare data into interactive, actionable insights.", art: "dashboards",
        bullets: ["Provides interactive Power BI dashboards across clinical, pharmacy and financial operations.", "Enables users to monitor patient outcomes, provider performance and pharmacy operations.", "Offers consolidated views, trends and KPIs to support informed decisions."] },
      { n: "05", title: "Automated Reporting", headline: "Deliver the right information at the right time.", art: "reporting",
        bullets: ["Automates daily, weekly and monthly report generation.", "Delivers scheduled reports in convenient formats, including PDF and Excel.", "Reduces manual reporting effort and ensures timely access to business information."] },
      { n: "06", title: "Regulatory & Compliance Reporting", headline: "Simplify healthcare reporting with reliable, standardized reports.", art: "regulatory",
        bullets: ["Supports healthcare regulatory and compliance reporting requirements.", "Automates specialized reports such as 340B and FPAR.", "Improves reporting consistency, accuracy and visibility for compliance monitoring."] },
    ] },
  ],
};

export const OFFERINGS = {
  title: "HC Insights Service Offerings",
  intro: "Our Healthcare Data & Analytics services support you at every stage, from data integration and analytics implementation to reporting automation, ongoing support and continuous improvement.",
  stagesTitle: "HCInsights: Four stages of delivery",
  stages: [
    { n: "01", title: "Consulting", description: "Understand healthcare data requirements and define the right analytics strategy to deliver meaningful business insights.",
      activities: ["Healthcare data and reporting requirement analysis", "Assessment of Athena Health and pharmacy data sources", "KPI identification and dashboard planning", "Healthcare data model and reporting architecture design", "Analytics roadmap and solution recommendations"],
      outcome: "A clear healthcare analytics roadmap aligned with organizational goals." },
    { n: "02", title: "Delivery & Execution", description: "Transform healthcare data into a unified analytics platform with reliable data integration, processing and interactive reporting.",
      activities: ["Athena Health and pharmacy data integration", "SQL Server database development and data management", "SSIS-based ETL workflows and data transformations", "Power BI dashboard development and implementation", "Data validation, testing and deployment"],
      outcome: "An integrated healthcare analytics solution with reliable dashboards and reporting capabilities." },
    { n: "03", title: "Managed Support", description: "Keep your healthcare analytics environment reliable, accurate and continuously aligned with changing business requirements.",
      activities: ["Monitor scheduled data loads and ETL processes", "Support Power BI dataset refresh and gateway connectivity", "Troubleshoot data quality and reporting issues", "Enhance existing dashboards and reporting features", "Maintain data accuracy and performance"],
      outcome: "Reliable analytics operations with continuous support and improved reporting performance." },
    { n: "04", title: "Training", description: "Empower healthcare teams to explore dashboards, understand performance metrics and make informed decisions using HCInsights.",
      activities: ["Power BI dashboard navigation and usage", "Understanding healthcare KPIs and business metrics", "Interactive filters, slicers and report exploration", "Interpreting clinical and operational insights", "User guidance and knowledge transfer"],
      outcome: "Confident users equipped to leverage healthcare analytics for better decision-making." },
  ],
};

/** DRAFT accelerators (flag off). Built from the dashboards and regulatory extracts shown in the decks. */
export const ACCELERATORS = {
  title: "HC Insights Accelerators",
  intro: "Ready-made dashboard and reporting starting points that shorten the path to your first insights. Draft content: the final list is pending.",
  items: [
    { title: "Provider performance", text: "Provider productivity, performance and patient volumes." },
    { title: "Patient and appointments", text: "Patient access and appointment utilisation." },
    { title: "Pharmacy scripts and inventory", text: "Script activity and drug inventory across pharmacy locations." },
    { title: "Vaccine tracking", text: "Vaccine activity and public-health reporting." },
    { title: "Provider billing", text: "Charges, payments and encounters by provider and department." },
    { title: "Regulatory extracts", text: "Automated 340B, FPAR, NACHC and COVID data extracts." },
  ],
};

export const HC_CTA = { title: "See HC Insights on your own data", text: "Tell us about your systems and reporting needs. We will suggest where to start.", button: "Talk to Our Team" };

// ---------------------------------------------------------------------------------------------------------
// Short factual summaries for llms.txt, llms-full.txt and the Service JSON-LD.
// ---------------------------------------------------------------------------------------------------------
export const SUMMARIES = {
  industry: "Meridanta helps healthcare providers, payers and pharma bring clinical, pharmacy and financial data into one trusted view, from a data hub and semantic model to executive dashboards and automated regulatory reporting. Engagement models: assessment and roadmap (2 to 3 weeks), outcome-linked proof of concept (3 to 4 weeks), use-case implementation and team augmentation.",
  hcInsights: HC.text,
};
