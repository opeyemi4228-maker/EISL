// Page content for the institute's primary sections.
//
// Copy here is structural — it describes how EISL is organised, drawn from the
// canonical positioning in data/site.js. Anything that needs verified
// institutional fact (named officers, dates, fees, accreditation bodies) is
// left deliberately generic and marked with a PLACEHOLDER comment.

// ---------------------------------------------------------------- ABOUT ----

export const identity = [
  {
    title: "A Conservatory of Leadership",
    description:
      "Not a business school with a leadership module, but an institute built end to end around the formation of strategic leaders.",
  },
  {
    title: "A Think Tank with Teeth",
    description:
      "Research designed to be used — frameworks, indices, and briefs written for the people who actually hold the decision.",
  },
  {
    title: "A Laboratory for Practice",
    description:
      "Simulations, tools, and institutional design tested against real complexity before they are taught as doctrine.",
  },
  {
    title: "A Global Commons",
    description:
      "A lifelong community connecting students, executives, educators, governments, and institutions across continents.",
  },
];

export const story = [
  {
    phase: "The Question",
    description:
      "EISL began with a question that conventional education kept answering badly: why do capable institutions still fail when the future arrives faster than their plans?",
  },
  {
    phase: "The Diagnosis",
    description:
      "The gap was never raw intelligence or effort. It was foresight, judgment under uncertainty, and the capacity to act coherently before the evidence is complete.",
  },
  {
    phase: "The Design",
    description:
      "The institute was designed backwards from that gap — teaching, research, innovation, and convening built as one system rather than four departments.",
  },
  {
    phase: "The Commons",
    description:
      "What began as a programme became an ecosystem: an academy, a think tank, an innovation laboratory, and a global leadership commons.",
  },
];

export const philosophy = {
  term: "Ekkolaptikos",
  gloss: "from the Greek — to hatch, to bring forth from incubation",
  principles: [
    {
      title: "Leaders Are Hatched",
      description:
        "Leadership is not an inheritance or a personality type. It is a capability incubated under deliberate conditions — pressure, feedback, reflection, and consequence.",
    },
    {
      title: "Foresight Before Response",
      description:
        "Strategic leaders read the future early. We train the disciplined anticipation that turns disruption into a decision already rehearsed.",
    },
    {
      title: "Judgment Over Formula",
      description:
        "Complexity defeats checklists. We build the judgment to weigh incomplete evidence, competing goods, and irreversible trade-offs.",
    },
    {
      title: "Capability Made Transferable",
      description:
        "Formation that stays with the individual is charisma. Formation that reshapes the institution is leadership.",
    },
  ],
};

export const governance = [
  {
    body: "Board of Trustees",
    remit:
      "Holds the institute's mission, integrity, and long-term stewardship. Appoints executive leadership and safeguards academic independence.",
  },
  {
    body: "Academic Council",
    remit:
      "Governs curriculum, academic standards, assessment, and the integrity of every award the institute confers.",
  },
  {
    body: "Research Ethics Committee",
    remit:
      "Reviews research design, data governance, and publication ethics across the think tank and research centres.",
  },
  {
    body: "Global Advisory Council",
    remit:
      "Convenes external practitioners and partner institutions to keep the institute's work tested against real conditions.",
  },
];

// PLACEHOLDER: offices described by remit, not by name. Replace with the
// institute's actual officeholders when confirmed.
export const offices = [
  {
    role: "Office of the President",
    remit:
      "Institutional vision, global representation, and the coherence of the ecosystem as a whole.",
  },
  {
    role: "Office of the Provost",
    remit:
      "Academic strategy, faculty appointments, and the standard of every programme taught.",
  },
  {
    role: "Director of Research",
    remit:
      "The think tank's agenda, publication pipeline, and the institute's research centres.",
  },
  {
    role: "Director of Global Partnerships",
    remit:
      "Institutional agreements, the partner network, and the Global Leadership Commons.",
  },
];

export const facultyModel = [
  {
    title: "Scholar–Practitioners",
    description:
      "Faculty are appointed for the meeting point of rigour and consequence — people who have both published the theory and carried the decision.",
  },
  {
    title: "Cross-Disciplinary by Design",
    description:
      "Strategy, governance, economics, technology, ethics, and foresight taught in conversation with one another rather than in isolation.",
  },
  {
    title: "Global by Composition",
    description:
      "A faculty drawn across regions so that leadership is never taught as though one context were universal.",
  },
];

export const regions = [
  { name: "Africa", focus: "Youth leadership incubation, teacher formation, and continental summits." },
  { name: "Europe", focus: "Policy research partnerships and executive education collaborations." },
  { name: "North America", focus: "Institutional research links and executive programme delivery." },
  { name: "Asia–Pacific", focus: "Foresight practice, innovation exchange, and partner universities." },
  { name: "Middle East", focus: "Governance advisory and public-sector leadership programmes." },
  { name: "Latin America", focus: "Emerging partnerships across universities and civic institutions." },
];

// ------------------------------------------------------------ ACADEMICS ----

export const schools = [
  {
    name: "School of Strategic Leadership",
    description:
      "The institute's core discipline — foresight, strategy formation, judgment, and the exercise of leadership under uncertainty.",
  },
  {
    name: "School of Governance & Public Policy",
    description:
      "Statecraft, institutional design, regulation, and the leadership of public value in contested environments.",
  },
  {
    name: "School of Business & Enterprise Leadership",
    description:
      "Corporate strategy, organisational transformation, and enterprise leadership built for volatility.",
  },
  {
    name: "School of Innovation & Technology Futures",
    description:
      "Emerging technology, digital transformation, and the strategic questions technology forces on institutions.",
  },
  {
    name: "School of Education & Human Development",
    description:
      "Educational leadership, teacher formation, and the systems that develop human capability at scale.",
  },
  {
    name: "School of Global Affairs & Diplomacy",
    description:
      "International relations, negotiation, multilateral practice, and leadership across borders.",
  },
];

export const courses = [
  { name: "Strategic Foresight & Scenario Planning", mode: "8 weeks · Online" },
  { name: "Decision-Making Under Uncertainty", mode: "6 weeks · Online" },
  { name: "Institutional Design & Reform", mode: "8 weeks · Hybrid" },
  { name: "Negotiation & Strategic Influence", mode: "6 weeks · Online" },
  { name: "Crisis Leadership & Resilience", mode: "6 weeks · Hybrid" },
  { name: "Ethics, Power & Accountability", mode: "8 weeks · Online" },
];

export const diplomas = [
  {
    name: "Diploma in Strategic Leadership",
    duration: "12 months",
    description:
      "The institute's flagship diploma — the full arc from foresight and analysis through judgment, decision, and institutional execution.",
  },
  {
    name: "Diploma in Public Governance",
    duration: "12 months",
    description:
      "For leaders in government, regulation, and public institutions responsible for public value under political constraint.",
  },
  {
    name: "Diploma in Organisational Transformation",
    duration: "9 months",
    description:
      "For those carrying change through real organisations — structure, culture, capability, and the politics of transition.",
  },
];

export const executive = [
  {
    name: "The Executive Leadership Intensive",
    format: "5 days · Residential",
    description:
      "A concentrated immersion for senior executives: foresight, strategic judgment, and decision rehearsal under pressure.",
  },
  {
    name: "Board & Governance Programme",
    format: "3 days · Residential",
    description:
      "For directors and trustees — oversight, risk, accountability, and the board's role in strategic direction.",
  },
  {
    name: "Public Sector Leaders Programme",
    format: "Modular · Hybrid",
    description:
      "For senior officials leading reform inside public institutions and multilateral bodies.",
  },
  {
    name: "Custom Institutional Programmes",
    format: "Designed to brief",
    description:
      "Built with an organisation around its own strategic problem, its own people, and its own operating reality.",
  },
];

export const certificates = [
  "Certified Strategic Foresight Practitioner",
  "Certified Leadership Coach & Mentor",
  "Certificate in Policy Analysis",
  "Certificate in Organisational Design",
  "Certificate in Crisis & Risk Leadership",
  "Certificate in Negotiation Practice",
];

export const pathways = [
  {
    stage: "Explore",
    description:
      "Short courses and open seminars — an entry point that costs little and reveals whether the discipline is yours.",
  },
  {
    stage: "Qualify",
    description:
      "Professional certificates and diplomas that convert interest into credentialled, transferable capability.",
  },
  {
    stage: "Advance",
    description:
      "Executive education and custom institutional programmes for leaders already carrying senior responsibility.",
  },
  {
    stage: "Contribute",
    description:
      "Fellowships, research affiliation, and teaching — the point at which a graduate becomes part of the faculty of practice.",
  },
];

// ------------------------------------------------------------- RESEARCH ----

export const researchAgenda = [
  {
    title: "Leadership Under Complexity",
    description:
      "How judgment actually performs when systems interact, evidence is partial, and the cost of delay compounds.",
  },
  {
    title: "Institutional Resilience",
    description:
      "Why some institutions absorb shock and adapt while structurally similar ones fracture under the same pressure.",
  },
  {
    title: "Foresight & Anticipatory Governance",
    description:
      "Building the capacity to govern for conditions that have not yet arrived — and to act on them early.",
  },
  {
    title: "Technology & Human Capability",
    description:
      "What emerging technology does to organisations, expertise, and the shape of leadership itself.",
  },
];

export const publicationTypes = [
  {
    name: "Books & Monographs",
    description:
      "Long-form scholarship developing the institute's frameworks in full, for readers who want the complete argument.",
  },
  {
    name: "Annual Leadership Reports",
    description:
      "The institute's flagship yearly assessment of leadership capacity, drawing on its indices and field research.",
  },
  {
    name: "Case Studies",
    description:
      "Structured accounts of real institutional decisions — written for teaching and for practitioners facing the same shape of problem.",
  },
];

export const journals = [
  {
    name: "Journal of Strategic Leadership",
    cadence: "Biannual · Peer-reviewed",
    description:
      "Original scholarship on leadership theory, strategic judgment, and institutional practice.",
  },
  {
    name: "Review of Governance & Futures",
    cadence: "Annual · Peer-reviewed",
    description:
      "Research at the intersection of governance, foresight, and public institutional design.",
  },
];

export const researchCentres = [
  {
    name: "Centre for Strategic Foresight",
    description:
      "Scenario methodology, horizon scanning, and the practice of anticipatory analysis.",
  },
  {
    name: "Centre for Governance & Institutional Reform",
    description:
      "Institutional architecture, accountability systems, and the mechanics of reform.",
  },
  {
    name: "Centre for Leadership Ethics",
    description:
      "Power, responsibility, and the moral dimension of consequential decisions.",
  },
  {
    name: "Centre for African Leadership Studies",
    description:
      "Leadership formation, youth capability, and institutional development across the continent.",
  },
];

export const outputs = [
  {
    kind: "Policy Briefs",
    lead: "Evidence for decision-makers",
    description:
      "Short, sharp, and written to be read before a decision rather than cited after it. Each brief states the problem, the evidence, the options, and the trade-off each option carries.",
    href: "#policy-briefs",
  },
  {
    kind: "Working Papers",
    lead: "Research in progress",
    description:
      "Findings released while the argument is still being tested — published early and openly so critique can improve them before they harden into doctrine.",
    href: "#working-papers",
  },
];

// ----------------------------------------------------------- ADMISSIONS ----

export const admissionSteps = [
  {
    title: "Choose Your Programme",
    description:
      "Start from where you actually are — a short course, a diploma, an executive intensive, or a custom institutional programme.",
  },
  {
    title: "Submit Your Application",
    description:
      "A single online form: your background, your current responsibility, and a short statement of what you intend to change.",
  },
  {
    title: "Review & Conversation",
    description:
      "Applications are assessed by the admissions committee. Diploma and executive candidates are invited to a short conversation.",
  },
  {
    title: "Offer & Enrolment",
    description:
      "Successful candidates receive an offer with enrolment details, fee schedule, and the start date of their cohort.",
  },
];

export const requirements = [
  {
    track: "Short Courses & Certificates",
    criteria:
      "Open enrolment. No formal prerequisite beyond professional or academic interest in the subject.",
  },
  {
    track: "Diplomas",
    criteria:
      "A first degree or equivalent professional experience, plus a statement of purpose and one reference.",
  },
  {
    track: "Executive Education",
    criteria:
      "Senior leadership responsibility, typically with several years at director level or its equivalent.",
  },
  {
    track: "Institutional Programmes",
    criteria:
      "Commissioned by the organisation. Begins with a scoping conversation rather than an application form.",
  },
];

// PLACEHOLDER: intake cadence shown structurally. Replace with the institute's
// published academic calendar once dates are confirmed.
export const intakes = [
  { term: "Winter Cohort", window: "Applications open · Rolling" },
  { term: "Spring Cohort", window: "Applications open · Rolling" },
  { term: "Autumn Cohort", window: "Applications open · Rolling" },
];

export const funding = [
  {
    name: "Merit Scholarships",
    description:
      "Partial awards for candidates whose record and statement demonstrate exceptional leadership potential.",
  },
  {
    name: "Institutional Sponsorship",
    description:
      "Organisations sponsoring cohorts of their own leaders, with fees invoiced directly to the institution.",
  },
  {
    name: "Regional Access Awards",
    description:
      "Support for candidates from under-represented regions, protecting the global composition of every cohort.",
  },
];

export const faqs = [
  {
    question: "Do I need a first degree to apply?",
    answer:
      "Not for short courses and professional certificates, which are open enrolment. Diploma programmes ask for a first degree or equivalent professional experience — substantial leadership responsibility can stand in place of the degree.",
  },
  {
    question: "Can I study while working full time?",
    answer:
      "Yes. Programmes are built for people already carrying responsibility. Short courses and diplomas run online or hybrid with asynchronous coursework, and executive programmes are delivered in concentrated residential blocks.",
  },
  {
    question: "Are programmes delivered online or in person?",
    answer:
      "Both. Courses and certificates are primarily online, diplomas run hybrid, and executive intensives are residential — deliberately, because some formation only happens in a room together.",
  },
  {
    question: "How are applications assessed?",
    answer:
      "On evidence of capability and seriousness of intent rather than credentials alone. The admissions committee weighs your background, your current responsibility, and what you intend to do with the formation.",
  },
  {
    question: "Is financial support available?",
    answer:
      "Merit scholarships, regional access awards, and institutional sponsorship are all available. Indicate your interest in the application and the admissions office will follow up.",
  },
  {
    question: "Can my organisation commission a programme?",
    answer:
      "Yes. Custom institutional programmes are designed around your organisation's own strategic problem. These begin with a scoping conversation through the partnerships office.",
  },
];
