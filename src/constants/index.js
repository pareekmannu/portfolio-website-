const navLinks = [
  {
    name: "About",
    link: "#hero",
  },
  {
    name: "Education",
    link: "#education",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
  {
    name: "Certifications",
    link: "#certifications",
  },
  {
    name: "Contact",
    link: "#contact",
  },
];

const words = [
  { text: "Data", imgPath: "/images/ideas.svg" },
  { text: "SQL", imgPath: "/images/concepts.svg" },
  { text: "Python", imgPath: "/images/code.svg" },
  { text: "BI", imgPath: "/images/ideas.svg" },
  { text: "Insights", imgPath: "/images/concepts.svg" },
  { text: "Dashboards", imgPath: "/images/designs.svg" },
];

const counterItems = [
  { value: 2, suffix: "+", label: "Analytics Projects" },
  { value: 5, suffix: "+", label: "Power BI Dashboards" },
  { value: 7, suffix: "K+", label: "Records Processed" },
  { value: 50, suffix: "%", label: "Top Customer Share" },
];

const logoIconsList = [
  {
    imgPath: "/images/logos/company-logo-1.png",
  },
  {
    imgPath: "/images/logos/company-logo-2.png",
  },
  {
    imgPath: "/images/logos/company-logo-3.png",
  },
  {
    imgPath: "/images/logos/company-logo-4.png",
  },
  {
    imgPath: "/images/logos/company-logo-5.png",
  },
  {
    imgPath: "/images/logos/company-logo-6.png",
  },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Advanced Analytics",
    desc: "Translate raw transactional data into strategic insights with Python, SQL, Power BI, and Excel.",
  },
  {
    imgPath: "/images/time.png",
    title: "ETL & Data Modeling",
    desc: "Build resilient pipelines, clean complex datasets, and scale interactive reporting for fast decisions.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Business Impact",
    desc: "Identify revenue leakage, customer segment drivers, and top-performing market opportunities.",
  },
];

const techStackImgs = [
  {
    name: "Python",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "PostgreSQL",
    imgPath: "/images/logos/git.svg",
  },
  {
    name: "Power BI",
    imgPath: "/images/seo.png",
  },
  {
    name: "Advanced Excel",
    imgPath: "/images/time.png",
  },
  {
    name: "DAX",
    imgPath: "/images/chat.png",
  },
];

const expCards = [
  {
    review:
      "Executed risk diagnostics on a transactional dataset of 5K customers and $1.75M in revenue, isolating financial leakage through Python and SQL.",
    imgPath: "/images/exp1.png",
    logoPath: "/images/logo1.png",
    title: "The Profit Preservation Initiative",
    date: "2025",
    responsibilities: [
      "Built data transformation pipelines to track and flag high-risk product lines with return rates up to 9.1%.",
      "Engineered an end-to-end ETL pipeline to clean, merge, and structure raw transactional records.",
      "Enabled automated multi-dimensional analysis across 7K product returns for reliable decision-making.",
    ],
  },
  {
    review:
      "Designed a macro-performance BI dashboard to uncover expansion opportunities across major regions and uncover critical customer segment insights.",
    imgPath: "/images/exp2.png",
    logoPath: "/images/logo2.png",
    title: "Global Sales Performance Insights",
    date: "2025 - 2026",
    responsibilities: [
      "Built a Star-Schema data model and portfolio visualizations in Power BI to map volume versus value.",
      "Performed customer segment modeling via Power Query, revealing the Consumer segment controls 50.7% of sales volume.",
      "Delivered insights that identified a $710K top-performing market and growth opportunities.",
    ],
  },
];

const testimonials = [
  {
    name: "Tata GenAI Analytics Simulation",
    mentions: "Forage",
    review: "Completed a real-world simulation focused on analytics workflows and GenAI-assisted business insights.",
    imgPath: "/images/client1.png",
  },
  {
    name: "Advanced SQL Server Diploma",
    mentions: "Alison",
    review: "Demonstrated proficiency in SQL Server, query optimization, and advanced database concepts.",
    imgPath: "/images/client3.png",
  },
  {
    name: "Data Analytics Vocational Training",
    mentions: "Ducat Education / IITM",
    review: "Built hands-on analytics skills in data cleaning, visualization, and business reporting.",
    imgPath: "/images/client2.png",
  },
  {
    name: "RAG Chatbot with Python",
    mentions: "LetsUpgrade",
    review: "Built an end-to-end retrieval augmented generation chatbot using Python and data pipelines.",
    imgPath: "/images/client5.png",
  },
];

const socialImgs = [
  {
    name: "linkedin",
    imgPath: "/images/linkedin.png",
  },
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  testimonials,
  socialImgs,
  techStackImgs,
  navLinks,
};
