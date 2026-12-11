export const site = {
  name: 'Kirby L. Jordan',
  email: 'kirbyljordan2026@alum.northwestern.edu',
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

const education = { label: 'Education', detail: 'Bachelor of Science in English in Writing, Northwestern University, June 2026' }

export const about: Record<Audience, AboutContent> = {
  saas: {
    eyebrow: 'About me — for SaaS implementation',
    title: 'I translate how a tool works into how a customer will actually use it.',
    paragraphs: [
      'Implementation is partnership, not handoff. As a Client Implementation Manager at RCI/The Registry Collection, I led new clients from discovery through go-live: gathering requirements, configuring the platform to their workflows, running training, and coordinating with support, product, and operations to resolve issues.',
      'Before that, I owned Beautiful Feat Marketing in Detroit, where I implemented WordPress, HubSpot, MailChimp, and Google Sites for clients, configuring each one to fit their business rather than forcing them to fit the tool. I also design product flows myself: I built AutonoMe, a clickable app prototype in Figma. I’m seeking a remote SaaS implementation role.',
    ],
    highlights: [
      { label: 'Client implementation', detail: 'Client Implementation Manager, RCI/The Registry Collection' },
      { label: 'Platform rollouts', detail: 'Owner & Implementation Consultant, Beautiful Feat Marketing' },
      { label: 'Platforms', detail: 'WordPress, HubSpot, MailChimp, Google Sites, CRM systems' },
      { label: 'Product thinking', detail: 'AutonoMe, an app prototype designed in Figma' },
      education,
    ],
    cta: { label: 'Connect on LinkedIn', href: site.linkedinUrl },
    resume: '/resumes/kirby-jordan-implementation-resume.pdf',
  },
  success: {
    eyebrow: 'About me — for customer success',
    title: 'I listen for the real need, then explain the way forward clearly.',
    paragraphs: [
      'I’m a customer-focused professional who has owned client relationships from first conversation to long-term adoption. As a Client Relationship Manager at RCI/The Registry Collection, I guided clients through onboarding, ran regular check-ins and training, and caught concerns early; at Dunning Toyota, I translated technical information into plain language and solved customer problems through patient listening.',
      'As owner and client success manager of Beautiful Feat Marketing, I was each client’s day-to-day point of contact, delivered training from established playbooks, and tracked engagement against clear metrics. I’m seeking a remote Customer Success role where retention comes from customers genuinely getting value.',
    ],
    highlights: [
      { label: 'Client relationships', detail: 'Client Relationship Manager, RCI/The Registry Collection' },
      { label: 'Client success', detail: 'Owner & Client Success Manager, Beautiful Feat Marketing' },
      { label: 'Customer service', detail: 'Customer Service Representative, Dunning Toyota' },
      { label: 'Engagement & risk', detail: 'Monitoring adoption, flagging risks early, escalating well' },
      education,
    ],
    cta: { label: 'Connect on LinkedIn', href: site.linkedinUrl },
    resume: '/resumes/kirby-jordan-customer-success-resume.docx',
  },
  health: {
    eyebrow: 'About me — for healthcare CS & implementation',
    title: 'Healthcare software works when patients and clinicians trust it.',
    paragraphs: [
      'I bring client onboarding, training, and day-to-day support to healthcare. As a Client Relationship Manager at RCI/The Registry Collection, I guided clients through onboarding and implementation and caught concerns early; as owner and client success manager of Beautiful Feat Marketing, I delivered standardized training, monitored engagement, and escalated risks before they became problems.',
      'Healthcare is where I want that work to count. I’m applying to online Master of Public Health programs focused on neurology patients and long-term care, and I designed AutonoMe, a Figma prototype where patients log flare-ups and physicians follow along toward a shared goal. I write about informed consent and patient data privacy, too. I’m seeking a remote customer success or implementation role in healthcare SaaS.',
    ],
    highlights: [
      { label: 'Onboarding & implementation', detail: 'Client Relationship Manager, RCI/The Registry Collection' },
      { label: 'Healthcare product', detail: 'AutonoMe, a patient–physician flare-up tracker (Figma)' },
      { label: 'Public health', detail: 'Applying to online MPH programs: neurology & long-term care' },
      { label: 'Patient data', detail: 'Writing on informed consent and privacy' },
      education,
    ],
    cta: { label: 'Connect on LinkedIn', href: site.linkedinUrl },
    resume: '/resumes/kirby-jordan-healthcare-cs-resume.docx',
  },
  admissions: {
    eyebrow: 'About me — for admissions',
    title: 'I want to repair the broken bridge between patients and physicians.',
    paragraphs: [
      'I believe the purpose of public health is to protect the health of a society by giving every individual the information and tools to pursue their ideal life. Nothing robs a person of that more than poor health, and poor health is so often precipitated by a lack of knowledge. The cruel irony of our moment is that information has never been more accessible, or more misunderstood.',
      'My third pregnancy showed me how broken the bridge of communication between patients and physicians can be, and how directly it shapes the efficacy of care. I wrote about it in “Birthing Justice,” an essay from my memoir-in-vignettes, Gait. Both speak to what draws me to public health: the importance of having a voice.',
      'I earned my Bachelor of Science in English in Writing from Northwestern University in 2026, and I’m applying to online Master of Public Health programs to study neurology patients and long-term care. My practicum, Clear Pathways, will use mixed methods to examine the web experience of neurology patients and physicians, building toward a patient-centered resource that honors both the patient’s voice and the physician’s expertise. My integrative project, Choosing Under Uncertainty, explores autonomy, evidence, and integrative pain and spasticity care for people living with degenerative and neuromuscular conditions.',
      'AutonoMe, the Figma prototype below, is an early sketch of that bridge: patients log flare-ups, physicians follow along, and both work toward a shared goal like pain or trigger management. Long term, I plan to pursue an MD/PhD and practice neurology, specializing in neuromuscular care while conducting and writing research in that arena.',
    ],
    highlights: [
      { label: 'Undergraduate', detail: 'B.S. in English in Writing, Northwestern, 2026' },
      { label: 'Program', detail: 'Master of Public Health (online), applying' },
      { label: 'MPH focus', detail: 'Neurology patients and long-term care' },
      { label: 'Practicum', detail: 'Clear Pathways: a patient-centered web resource for neurologic care' },
      { label: 'Integrative project', detail: 'Autonomy and integrative pain and spasticity care' },
      { label: 'Prototype', detail: 'AutonoMe, a shared flare-up tracker (Figma)' },
      { label: 'Long-term goal', detail: 'MD/PhD, neuromuscular neurology' },
      { label: 'Long-form writing', detail: 'Gait, a memoir in vignettes, in progress' },
      { label: 'Public writing', detail: `${site.substackName} on Substack` },
    ],
    cta: { label: 'Read the writing', href: '#writing' },
    resume: null,
  },
  reader: {
    eyebrow: 'About me',
    title: 'One person, many threads, one belief.',
    paragraphs: [
      'I’m Kirby — a writer, a soon-to-be notary, a public health grad school applicant, and a neighbor with dirt under my fingernails from the community garden.',
      'Everything here circles one belief: everyone deserves the information and the voice to pursue their ideal life. I explore it in memoir, in public health, at the signing table, and in the soil.',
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
