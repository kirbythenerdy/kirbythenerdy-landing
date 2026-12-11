export const site = {
  name: 'Kirby L. Jordan',
  email: 'Kirbyjordan2026@u.northwestern.edu',
  phoneHref: 'tel:+18153212985',
  substackName: 'Writefully So',
  substackUrl: 'https://substack.com/@kirbyljordan',
  linkedinUrl: 'https://www.linkedin.com/in/kirbythenerdy',
  linkedinHandle: 'kirbythenerdy',
  githubUrl: 'https://github.com/kirbythenerdy',
  githubHandle: 'kirbythenerdy',
  autonomeFigmaUrl: 'https://www.figma.com/design/INTal9IlqrFRTtohOWKkOR',
}

export type Audience = 'saas' | 'success' | 'health' | 'admissions' | 'reader'

export const recruiterAudiences: Audience[] = ['saas', 'success', 'health']

export const audiences: { id: Audience; label: string; prompt: string }[] = [
  { id: 'saas', label: 'SaaS implementation', prompt: 'I’m hiring for SaaS implementation' },
  { id: 'success', label: 'Customer success', prompt: 'I’m hiring for customer success' },
  { id: 'health', label: 'Healthcare CS & implementation', prompt: 'I’m hiring for healthcare CS or implementation' },
  { id: 'admissions', label: 'Admissions', prompt: 'I’m on an admissions team' },
  { id: 'reader', label: 'Just reading', prompt: 'I’m here for the writing' },
]

/** Old ?for= links and saved choices from before the recruiter view was split. */
export const audienceAliases: Record<string, Audience> = { recruiter: 'health' }

type AboutContent = {
  eyebrow: string
  title: string
  paragraphs: string[]
  highlights: { label: string; detail: string }[]
  cta: { label: string; href: string }
  /** Path to a PDF in /public/resumes. Leave null until the file is uploaded so no broken link shows. */
  resume: string | null
}

const education = { label: 'Education', detail: 'B.A. in English (Writing), Northwestern University, June 2026' }

export const about: Record<Audience, AboutContent> = {
  saas: {
    eyebrow: 'About me — for SaaS implementation',
    title: 'I translate how a tool works into how a customer will actually use it.',
    paragraphs: [
      'Implementation lives or dies on clear explanation. As a self-employed digital marketer, I managed Google Ads and Meta campaigns for my clients, read the performance data, and explained what it meant in plain language matched to each client’s technical comfort.',
      'At SeatGeek, I worked remotely in a fast-paced digital environment, troubleshooting account questions and walking customers through the platform. I also design product flows myself: I built AutonoMe, a clickable app prototype in Figma. I’m seeking a remote SaaS implementation or onboarding role.',
    ],
    highlights: [
      { label: 'Client platforms', detail: 'Google Ads & Meta campaigns, managed for clients' },
      { label: 'Remote, digital-first', detail: 'Customer Service / Sales Representative, SeatGeek' },
      { label: 'Product thinking', detail: 'AutonoMe, an app prototype designed in Figma' },
      education,
    ],
    cta: { label: 'Connect on LinkedIn', href: site.linkedinUrl },
    resume: null,
  },
  success: {
    eyebrow: 'About me — for customer success',
    title: 'I listen for the real need, then explain the way forward clearly.',
    paragraphs: [
      'I’m a customer-focused professional with experience across remote customer support, digital marketing, sales, and hospitality. At SeatGeek, I supported customers in a fast-paced digital environment, handling account questions, de-escalation, and service recovery with professionalism and empathy.',
      'As a self-employed digital marketer, I kept long-term client relationships healthy by using performance data to make recommendations and reporting results honestly. I’m seeking a remote Customer Success role where retention comes from customers genuinely getting value.',
    ],
    highlights: [
      { label: 'Remote support & sales', detail: 'Customer Service / Sales Representative, SeatGeek' },
      { label: 'Client relationships', detail: 'Digital Marketing Entrepreneur: Google Ads & Meta campaigns' },
      { label: 'Service recovery', detail: 'Hospitality and tourism roles in fast-paced settings' },
      education,
    ],
    cta: { label: 'Connect on LinkedIn', href: site.linkedinUrl },
    resume: null,
  },
  health: {
    eyebrow: 'About me — for healthcare CS & implementation',
    title: 'Healthcare software works when patients and clinicians trust it.',
    paragraphs: [
      'I bring customer success and client experience to healthcare. At SeatGeek, I handled account questions, de-escalation, and service recovery remotely; as a digital marketer, I managed Google Ads and Meta campaigns for clients and explained results in plain language.',
      'Healthcare is where I want that work to count. I’m applying to online Master of Public Health programs focused on neurology patients and long-term care, and I designed AutonoMe, a Figma prototype where patients log flare-ups and physicians follow along toward a shared goal. I write about informed consent and patient data privacy, too. I’m seeking a remote customer success or implementation role in healthcare SaaS.',
    ],
    highlights: [
      { label: 'Customer success', detail: 'Customer Service / Sales Representative, SeatGeek' },
      { label: 'Healthcare product', detail: 'AutonoMe, a patient–physician flare-up tracker (Figma)' },
      { label: 'Public health', detail: 'Applying to online MPH programs: neurology & long-term care' },
      { label: 'Patient data', detail: 'Writing on informed consent and privacy' },
      education,
    ],
    cta: { label: 'Connect on LinkedIn', href: site.linkedinUrl },
    resume: null,
  },
  admissions: {
    eyebrow: 'About me — for admissions',
    title: 'I want patients and physicians working from the same record, toward the same goal.',
    paragraphs: [
      'I earned my B.A. in English (Writing) with a concentration in creative nonfiction from Northwestern University’s School of Professional Studies in June 2026. I’m applying to online Master of Public Health programs to study neurology patients and long-term care: what happens between appointments, when flare-ups go unrecorded and patients and physicians are working from different pictures of the same illness.',
      'To explore that, I designed AutonoMe, a prototype app in Figma where patients log flare-ups and physicians follow along, so both can work toward a shared goal like pain or trigger management.',
      'I’m writing a memoir in vignettes, with a Substack as its postscript, alongside essays on medical research and bioethics — informed consent, patient data and privacy, equity in research participation, and food access as a determinant of health.',
    ],
    highlights: [
      { label: 'Undergraduate', detail: 'B.A. English (Writing), Northwestern, 2026' },
      { label: 'Program', detail: 'Master of Public Health (online), applying' },
      { label: 'MPH focus', detail: 'Neurology patients and long-term care' },
      { label: 'Prototype', detail: 'AutonoMe, a shared flare-up tracker (Figma)' },
      { label: 'Research interests', detail: 'Bioethics, patient privacy, research equity' },
      { label: 'Long-form writing', detail: 'A memoir in vignettes, in progress' },
      { label: 'Public writing', detail: `${site.substackName} on Substack` },
    ],
    cta: { label: 'Read the writing', href: '#writing' },
    resume: null,
  },
  reader: {
    eyebrow: 'About me',
    title: 'One person, many threads, one question.',
    paragraphs: [
      'I’m Kirby — a writer, a soon-to-be notary, a public health grad school applicant, and a neighbor with dirt under my fingernails from the community garden.',
      'Everything here circles one question: what does it mean to witness someone well? I explore it in memoir, in health data, at the signing table, and in the soil.',
    ],
    highlights: [
      { label: 'Writing', detail: 'A memoir in vignettes and its Substack postscript' },
      { label: 'Healthcare', detail: 'Public health study and customer success' },
      { label: 'Notary', detail: 'Real estate, refinancing, and medical signings' },
      { label: 'Community', detail: 'An urban farming project' },
    ],
    cta: { label: 'Subscribe on Substack', href: site.substackUrl },
    resume: null,
  },
}

export const threads = [
  { id: 'writing', label: 'Memoir in vignettes', note: 'In progress' },
  { id: 'writing', label: 'The Substack postscript', note: 'Launching' },
  { id: 'healthcare', label: 'Master of Public Health, online', note: 'Applying' },
  { id: 'healthcare', label: 'Customer success, healthcare SaaS', note: 'Open to roles' },
  { id: 'notary', label: 'Notary signings', note: 'Commission pending' },
  { id: 'farm', label: 'Urban farming community', note: 'Ongoing' },
  { id: 'writing', label: 'Medical research & bioethics', note: 'Writing' },
] as const
