// Systems SustainIT reads from, grouped as the nine source strands.
// Logos are single-colour marks generated into src/assets/sources (see that folder's files).

const files = import.meta.glob('../../assets/sources/*.svg', { eager: true, import: 'default' }) as Record<string, string>;

export const LOGO: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop()!.replace('.svg', ''), url]),
);

// Width over height of each logo, for drawing them inside SVG
export const LOGO_AR: Record<string, number> = {"akamai": 2.45, "anthropic": 1.455, "apple": 1.0, "atlassian": 1.0, "aws": 1.673, "azure": 1.058, "bedrock": 0.952, "cisco": 1.0, "cloudflare": 2.188, "dell": 1.0, "dv360": 1.0, "fastly": 1.0, "gcp": 1.243, "gemini": 1.0, "github": 1.024, "googleads": 1.113, "googlesheets": 1.0, "hp": 1.0, "ibm": 2.498, "linkedin": 1.0, "meta": 1.497, "microsoft": 1.0, "netapp": 1.0, "nvidia": 5.224, "okta": 1.0, "openai": 0.985, "oracle": 7.642, "sap": 1.0, "schneider": 1.0, "slack": 1.0, "tiktok": 0.883, "vmware": 6.244, "zoom": 1.0};

// Per-logo display height in px where the mark is a wide wordmark or reads small
export const LOGO_HEIGHT: Record<string, number> = {
  aws: 18, oracle: 11, vmware: 13, nvidia: 14, ibm: 15, akamai: 17, schneider: 17, dell: 18, hp: 18,
};

/** [logo key or null, label, the logo is itself the name] */
export type SourcePill = [string | null, string, boolean?];

// One row per strand, the most-used system first (it sits nearest SustainIT)
export const SOURCE_ROWS: { strand: string; pills: SourcePill[] }[] = [
  { strand: 'Public cloud', pills: [['aws', 'AWS', true], ['azure', 'Microsoft Azure'], ['gcp', 'Google Cloud'], ['oracle', 'Oracle Cloud', true], [null, 'FOCUS exports']] },
  { strand: 'Data centres and colo', pills: [['schneider', 'EcoStruxure IT'], [null, 'Sunbird DCIM'], ['vmware', 'VMware', true], ['netapp', 'NetApp'], ['nvidia', 'NVIDIA', true], [null, 'Colo power invoices']] },
  { strand: 'Network and CDN', pills: [['cloudflare', 'Cloudflare'], ['akamai', 'Akamai', true], ['cisco', 'Cisco'], ['fastly', 'Fastly'], [null, 'Carrier invoices']] },
  { strand: 'Endpoints and workplace', pills: [['microsoft', 'Microsoft Intune'], [null, 'Jamf Pro'], ['apple', 'Apple Business Manager'], [null, 'DEX telemetry'], [null, 'Office meters']] },
  { strand: 'IT hardware purchases', pills: [['dell', 'Dell'], ['hp', 'HP'], [null, 'Lenovo'], [null, 'Coupa'], ['sap', 'SAP Ariba'], [null, 'ITAD certificates']] },
  { strand: 'IT vendors and services', pills: [[null, 'ServiceNow'], ['sap', 'SAP S/4HANA'], ['ibm', 'IBM Envizi'], [null, 'CDP'], [null, 'PACT network'], ['googlesheets', 'Supplier spreadsheets'], [null, 'Procurement export']] },
  { strand: 'SaaS and business apps', pills: [['okta', 'Okta'], ['microsoft', 'Entra ID'], ['slack', 'Slack'], ['atlassian', 'Atlassian'], ['zoom', 'Zoom'], [null, 'Salesforce'], ['github', 'GitHub']] },
  { strand: 'AI and LLM usage', pills: [['openai', 'OpenAI'], ['anthropic', 'Anthropic'], ['bedrock', 'Amazon Bedrock'], ['gemini', 'Google Gemini'], ['azure', 'Azure OpenAI'], ['bedrock', 'Amazon SageMaker'], ['azure', 'Azure Machine Learning']] },
  { strand: 'Marketing and ad tech', pills: [['googleads', 'Google Ads'], ['meta', 'Meta'], ['dv360', 'DV360'], [null, 'The Trade Desk'], ['linkedin', 'LinkedIn'], ['tiktok', 'TikTok']] },
];
