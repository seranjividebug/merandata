// All copy, figures and switches for the two healthcare pages:
//   /industries/healthcare/   and   /solutions/hc-insights/
// Edit here; the components only lay it out.
//
// SOURCES (see docs/HEALTHCARE_CLAIMS.md for the full list):
//   DOCX  = "HC insights Meridanta Content 1.docx"  (approved copy, used word for word where marked)
//   FQHC  = "US Healthcare Digital Transformation Case Study.pdf"
//   DECK  = the two sales decks (only their reusable healthcare content; no prospect names)
// Never add prospect names, client names or SightSpectrum company statistics here.

/** Switches for two optional sections. Both are live: the Accelerators content is final (12 Dec 2026 content document). */
export const showAccelerators = true;
export const showProvenOutcomes = true;

export const HC_PATH = "/industries/healthcare/";
export const HC_INSIGHTS_PATH = "/solutions/hc-insights/";

// Figures: the only numbers the pages show are those in the four Proven Outcomes cases below
// (10 -> 1 databases, 305 GB, 2 sources, 10+ Power BI reports, 1 TB+, 19 / 15 / 4 reports). Nothing else is quoted.
// ---------------------------------------------------------------------------------------------------------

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
 * Four real cases from the healthcare team's content document, described without client names.
 * Each case: label, title, short description, challenge, solution, outcome, result, tech chips and headline figures.
 * Behind `showProvenOutcomes`.
 */
export const OUTCOMES = {
  title: "Proven outcomes",
  intro: "Real results from healthcare data integration, pharmacy consolidation and compliance reporting automation.",
  cases: [
    { id: "pharmacy-consolidation", client: "For a Federally Qualified Health Center (FQHC)", title: "Pharmacy Database Integration and Consolidation",
      description: "Replicated 305 GB of data from 10 SQL Server databases into a single centralised database, with an overnight incremental data load.",
      challenge: "Pharmacy data was maintained across 10 SQL Server databases. Consolidated data access and reporting were complex, and a centralised data environment was required.",
      solution: "Integrated data from the 10 source SQL Server databases into one centralised database, and built reports that consolidate data from all 10 sources into a single source of truth.",
      outcome: "Pharmacy data is centralised in a single SQL Server database, with simpler data access and management and improved reporting and analysis.",
      result: "One centralised source of truth for pharmacy data, and simpler downstream reporting and analysis.",
      tech: ["SQL Server", "SSIS", "Power BI"],
      figures: [{ value: "10", label: "source databases" }, { value: "1", label: "centralised database" }, { value: "305 GB", label: "of data replicated" }] },
    { id: "healthcare-pharmacy-integration", client: "Data integration for an FQHC organisation", title: "Healthcare and Pharmacy Data Integration",
      description: "Integrated data from Snowflake and SQL Server to create datasets used for analytics and reporting.",
      challenge: "Healthcare and pharmacy data originated from multiple systems and sources. Separate datasets made unified reporting and analysis difficult, and a consolidated view of both was needed.",
      solution: "Integrated healthcare and pharmacy data from multiple sources, using SQL-based extraction, transformation and consolidation to prepare integrated datasets for centralised reporting and analysis.",
      outcome: "Healthcare and pharmacy data became easier to access, with a unified view across both domains and a stronger data foundation for cross-domain reporting and analytics.",
      result: "An integrated healthcare and pharmacy data environment, with consolidated reporting and analysis across both.",
      tech: ["SQL Server", "Snowflake", "SSIS / ETL", "Power BI"],
      figures: [{ value: "2", label: "source domains" }, { value: "10+", label: "Power BI reports" }, { value: "1 TB+", label: "of data" }] },
    { id: "340b-compliance", client: "Compliance reporting · FQHC organisation", title: "340B Compliance Reporting Automation",
      description: "Automated recurring 340B compliance reports with stored procedures and SSIS workflows, replacing manual report preparation.",
      challenge: "340B compliance required recurring reports on different reporting frequencies. Manual report preparation increased operational effort, and consistent, timely report generation was required.",
      solution: "Automated 15 weekly and 4 daily 340B compliance reports, with SQL stored procedures for report data processing and SSIS workflows that automate report generation and delivery.",
      outcome: "Standardised daily and weekly report generation, less repetitive manual reporting, and more consistent, efficient report processing.",
      result: "19 automated 340B compliance reports: 15 weekly and 4 daily.",
      tech: ["SQL Server", "SSIS", "Stored procedures", "Excel reporting"],
      figures: [{ value: "19", label: "automated reports" }, { value: "15", label: "weekly reports" }, { value: "4", label: "daily reports" }] },
    { id: "financial-reporting", client: "Financial reporting", title: "Healthcare Financial Reporting & Analytics",
      description: "Consolidated healthcare financial information into a structured reporting environment, to improve financial visibility, simplify analysis and support informed business decisions.",
      challenge: "Financial information was spread across different healthcare systems and data sources. Consolidating it for reporting and analysis took additional processing, and business users needed a consistent view of financial performance and trends.",
      solution: "Integrated financial information from the relevant healthcare data sources, used SQL Server and SSIS to extract, transform and prepare financial datasets, and built Power BI dashboards that present them as interactive reports, organised for trend analysis and management reporting.",
      outcome: "Better visibility of healthcare financial information, consolidated financial datasets for reporting and analysis, easier exploration of trends and performance indicators, and better access to information for management decisions.",
      result: "A consolidated financial reporting foundation, with interactive financial analysis in Power BI and more consistent, accessible financial reporting.",
      tech: ["SQL Server", "SSIS", "Financial data integration", "Power BI"],
      figures: [{ value: "Consolidated", label: "financial reporting foundation" }] },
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

/** HC Insights Accelerators: final content (12 Dec 2026 content document). No client figures here. */
export const ACCELERATORS = {
  title: "HC Insights Accelerators",
  intro: "Reusable, Meridanta-built components that simplify healthcare data integration, automate reporting, and accelerate analytics delivery.",
  items: [
    { title: "Pharmacy Data Consolidation",
      description: "Consolidate pharmacy data from multiple locations into one centralized source of truth.",
      challenge: "Pharmacy data is spread across multiple locations and databases, making collective analysis, monitoring and consolidated reporting difficult.",
      solution: ["Integrate data from multiple pharmacy databases into one centralized SQL Server database, using SQL and SSIS jobs.", "Use custom C# logic to parse patient notes that are stored in rich text format (RTF).", "Implement processing count tracking and error handling for reliable data integration."],
      builtWith: ["SQL Server", "SSIS", "C#"],
      features: ["Execute scheduled overnight jobs to fetch pharmacy data.", "Consolidate information from multiple pharmacy databases.", "Track data processing counts and integration status.", "Handle errors and identify failed data loads.", "Enable consolidated pharmacy analysis and 340B reporting."],
      benefits: ["Better visibility across pharmacy locations.", "Centralized access to pharmacy information.", "Easier analysis and consolidated reporting.", "Reduced manual effort and time savings.", "Simplified audit preparation."] },
    { title: "Healthcare & Pharmacy Integration",
      description: "Connect clinical and pharmacy data for a unified view of patient care, prescriptions and dispensing.",
      challenge: "Healthcare and pharmacy data sit in different systems, making it hard to integrate patient information, clinic prescriptions and dispensing records.",
      solution: ["Integrate healthcare data and pharmacy data from different platforms into a centralized data environment, using SQL and SSIS.", "Replicate health data from the Snowflake platform into a SQL Server database for clinical and operational analysis.", "Map healthcare clinic prescriptions with pharmacy dispensing information.", "Enable connected reporting across patients, clinics and pharmacies."],
      builtWith: ["SQL Server", "SSIS", "C#"],
      features: ["Execute scheduled overnight data integration jobs.", "Fetch and consolidate healthcare and pharmacy information.", "Track processing counts and integration status.", "Implement error handling for data processing.", "Enable patient, clinic and pharmacy analytics and create mapping between pharmacy and health data."],
      benefits: ["Connected view of clinical and pharmacy data.", "Better visibility into patient prescriptions and dispensing.", "Easier analysis across healthcare operations.", "Improved reporting and audit readiness.", "Reduced manual data reconciliation."] },
    { title: "340B & Family Planning Compliance Reports",
      description: "Automate the monthly Family Planning (FPAR) report and weekly 340B discounted drug reports, submission-ready.",
      challenge: "Social history answers are stored as raw text macros, which are hard to use for reporting. Organizations must submit the Family Planning report to the state, and 340B discounted drug data for 15 manufacturers.",
      solution: ["Extract and process social history information stored in text macros.", "Parse embedded question-and-answer data into structured information, using custom C# logic.", "Generate 340B discounted drug report information across all locations, using SQL and SSIS.", "Integrate the required data for regulatory and compliance reporting.", "Automatically generate formatted Excel reports based on reporting frequency.", "Deliver generated reports to users by email."],
      builtWith: ["SQL Server", "SSIS", "C#"],
      features: ["Automated extraction of text macro data.", "Parsing of social history questions and answers.", "Structured data preparation for compliance reporting.", "Automated generation of formatted Excel reports.", "Scheduled report generation and email delivery."],
      benefits: ["Simplifies 340B and FPAR reporting.", "Reduces manual report preparation.", "Improves reporting consistency and accuracy.", "Supports regulatory and compliance requirements.", "Saves time and simplifies audit preparation."] },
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
