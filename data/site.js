// Canonical site data for EISL — sourced from the EISL Master Reference document.

export const site = {
  name: "Ekkolaptikos Institute of Strategic Leadership",
  shortName: "EISL",
  signature: "Leading from the Future. Making futureproof leaders.",
  vision:
    "To be the premier global institute designing futureproofed leaders and solutions that enable societies to flourish amid complexity.",
  mission:
    "Advancing strategic leadership by equipping individuals and institutions with foresight, judgment, and transformative capability to shape resilient futures.",
};

// Main navigation, following the master sitemap.
export const navigation = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Identity", href: "/about#identity" },
      { label: "Our Story", href: "/about#our-story" },
      { label: "Philosophy", href: "/about#philosophy" },
      { label: "Vision & Mission", href: "/about#vision-mission" },
      { label: "Governance", href: "/about#governance" },
      { label: "Leadership", href: "/about#leadership" },
      { label: "Faculty", href: "/about#faculty" },
      { label: "Global Network", href: "/about#global-network" },
    ],
  },
  {
    label: "Academics",
    href: "/academics",
    children: [
      { label: "Schools", href: "/academics#schools" },
      { label: "Courses", href: "/academics#courses" },
      { label: "Diplomas", href: "/academics#diplomas" },
      { label: "Executive Education", href: "/academics#executive-education" },
      { label: "Professional Certificates", href: "/academics#certificates" },
      { label: "Learning Pathways", href: "/academics#pathways" },
    ],
  },
  {
    label: "Research",
    href: "/research",
    children: [
      { label: "Think Tank", href: "/research#think-tank" },
      { label: "Publications", href: "/research#publications" },
      { label: "Journals", href: "/research#journals" },
      { label: "Policy Briefs", href: "/research#policy-briefs" },
      { label: "Working Papers", href: "/research#working-papers" },
      { label: "Research Centres", href: "/research#centres" },
    ],
  },
  { label: "Innovation Lab", href: "/innovation-lab" },
  {
    label: "Leadership Platforms",
    href: "/leadership-platforms",
    children: [
      { label: "African Student Leadership Council", href: "/aslc" },
      { label: "African Students' Leadership Summit", href: "/aslc/summit" },
      { label: "World Students' Leadership Summit", href: "/leadership-platforms#wsls" },
      { label: "Students of Leadership", href: "/leadership-platforms#students-of-leadership" },
      { label: "African Youth Leadership Incubation", href: "/leadership-platforms#ayli" },
      { label: "African Teacher Incubation", href: "/leadership-platforms#ati" },
      { label: "Leadership Awards", href: "/leadership-platforms#awards" },
      { label: "Presidential Summit", href: "/leadership-platforms#presidential-summit" },
    ],
  },
  { label: "Events", href: "/events" },
  { label: "Admissions", href: "/admissions" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "News & Insights", href: "/news-insights" },
  { label: "Global Commons", href: "/global-commons" },
  { label: "Contact", href: "/contact" },
];

// The five institutional pillars.
export const pillars = [
  {
    name: "Learn",
    description:
      "Academic programmes, executive education, certificates, diplomas, fellowships, lifelong learning.",
    href: "/academics",
  },
  {
    name: "Research",
    description:
      "Think tank, publications, journals, policy briefs, research centres.",
    href: "/research",
  },
  {
    name: "Innovate",
    description:
      "Innovation Lab, simulations, leadership tools, digital platforms, institutional design.",
    href: "/innovation-lab",
  },
  {
    name: "Convene",
    description: "ASLS, WSLS, forums, awards, global events.",
    href: "/leadership-platforms",
  },
  {
    name: "Partner",
    description:
      "Governments, universities, corporations, foundations, NGOs, international organizations.",
    href: "/partnerships",
  },
];

// Four institutions, one ecosystem.
export const ecosystem = [
  {
    name: "An Academy",
    description:
      "Executive education, postgraduate programmes, professional certifications, leadership incubation, and lifelong learning.",
  },
  {
    name: "A Think Tank",
    description:
      "Original research, strategic frameworks, policy insights, leadership indices, and scholarly publications.",
  },
  {
    name: "An Innovation Ecosystem",
    description:
      "New models, simulations, laboratories, digital tools, and strategic solutions that bridge theory and practice.",
  },
  {
    name: "A Global Leadership Commons",
    description:
      "Convening students, executives, researchers, educators, governments, businesses, universities, and international partners into a lifelong community of collaboration and shared learning.",
  },
];
