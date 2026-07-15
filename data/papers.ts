export interface Paper {
  title: string;
  authors: string;
  venue: string;
  links: { label: string; href: string }[];
  projectSlug?: string; // links to /projects#slug for detailed write-up
}

const papers: Paper[] = [
  {
    title: "BloomIntent: Automating Search Evaluation with LLM-Generated Fine-Grained User Intents",
    authors: "Yoonseo Choi, Eunhye Kim, Hyunwoo Kim, Donghyun Park, Honggu Lee, Jin Young Kim, and Juho Kim",
    venue: "UIST 2025",
    links: [
      { label: "ACM DL", href: "https://doi.org/10.1145/3746059.3747677" },
    ],
  },
  {
    title: "Can Fans Build Parasocial Relationships through Idols' Simulated Voice Messages?: A Study of AI Private Call Users' Perceptions, Cognitions, and Behaviors",
    authors: "Eun Jeong Kang, Haesoo Kim, Hyunwoo Kim, Susan R. Fussell, and Juho Kim",
    venue: "CSCW 2025",
    links: [
      { label: "ACM DL", href: "https://doi.org/10.1145/3711111" },
    ],
  },
  {
    title: "DataDive: Supporting Readers' Contextualization of Statistical Statements with Data Exploration",
    authors: "Hyunwoo Kim, Khanh Duy Le, Gionnieve Lim, Dae Hyun Kim, Yoo Jin Hong, and Juho Kim",
    venue: "IUI 2024",
    links: [
      { label: "ACM DL", href: "https://dl.acm.org/doi/10.1145/3640543.3645155" },
    ],
    projectSlug: "datadive",
  },
  {
    title: "Using LLMs to Investigate Correlations of Conversational Follow-up Queries with User Satisfaction",
    authors: "Hyunwoo Kim, Yoonseo Choi, Taehyun Yang, Honggu Lee, Chaneon Park, Yongju Lee, Jin Young Kim, and Juho Kim",
    venue: "LLM4Eval @ SIGIR 2024",
    links: [{ label: "arXiv", href: "https://arxiv.org/abs/2407.13166" }],
  },
  {
    title: "When AI Meets the K-Pop Culture: A Case Study of Fans' Perception of AI Private Call",
    authors: "Eun Jeong Kang, Haesoo Kim, Hyunwoo Kim, and Juho Kim",
    venue: "AI Cultures @ NeurIPS 2022",
    links: [],
  },
  {
    title: "StarryThoughts: Facilitating Diverse Opinion Exploration on Social Issues",
    authors: "Hyunwoo Kim, Haesoo Kim, Kyung Je Jo, and Juho Kim",
    venue: "CSCW 2021",
    links: [
      { label: "ACM DL", href: "https://dl.acm.org/doi/10.1145/3449140" },
    ],
    projectSlug: "starrythoughts",
  },
  {
    title: "Improving Readers' Awareness of Divergent Viewpoints by Displaying Agendas of Comments in Online News Discussions",
    authors: "Taewook Kim, Hyunwoo Kim, Juho Kim, and Xiaojuan Ma",
    venue: "CSCW 2021 · Companion",
    links: [{ label: "ACM DL", href: "https://dl.acm.org/doi/10.1145/3462204.3481761" }],
  },
  {
    title: "Crowdsourcing Perspectives on Public Policy from Stakeholders",
    authors: "Hyunwoo Kim, Eun-Young Ko, Donghoon Han, Sung-Chul Lee, Simon T. Perrault, Jihee Kim, and Juho Kim",
    venue: "CHI 2019 · Extended Abstracts",
    links: [{ label: "ACM DL", href: "https://dl.acm.org/doi/10.1145/3290607.3312769" }],
    projectSlug: "policyscape",
  },
];

export default papers;
