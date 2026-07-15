export interface Education {
  degree: string;
  school: string;
  period: string;
  note: string;
  link?: { label: string; href: string };
}

export interface SocialLink {
  label: string;
  href: string;
}

export const profile = {
  name: "Hyunwoo Kim",
  title: "PhD · KAIST KIXLAB · HCI + AI",
  bio: "Hi, I’m Hyunwoo Kim. I design, build, and evaluate AI-powered interactive systems that help people discover diverse information and perspectives to make better decisions on complex issues.\n\nI completed my PhD in Computer Science at KAIST, where I worked with Professor [Juho Kim](https://juhokim.com) at [KIXLAB](https://kixlab.org). Throughout my PhD, I focused on building **interpretive scaffolds**, design elements surfacing alternative ways to interpret, examine, and integrate a piece of information into the reasoner’s thinking in the context of complex social issues. I plan to extend this line of research in diverse applied settings where multitude of perspectives is essential, such as user research and AI evaluation.\n\nOutside of research, I enjoy taking photos, traveling, and listening to Korean indie music. \n\nYou can reach me out at **khw0726 (at) kaist (dot) ac (dot) kr**.",
  lab: {
    name: "KIXLAB",
    url: "https://kixlab.org",
  },
  advisor: {
    name: "Juho Kim",
    url: "https://juhokim.com",
  },
  instagram: "https://www.instagram.com/hyunwoo.pics/",
  photo: "/hyunwoo.jpg",
  email: "khw0726 (at) kaist (dot) ac (dot) kr",
  cv: "/CV-HyunwooKim.pdf",
  social: [
    { label: "Twitter", href: "https://twitter.com/hyunwoo_iam" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/khw0726/" },
    { label: "Facebook", href: "https://facebook.com/hyunwoo.daniel.kim" },
    { label: "Google Scholar", href: "https://scholar.google.co.kr/citations?user=OEPR0jIAAAAJ&hl=en"}
  ] as SocialLink[],
};

export const education: Education[] = [
  {
    degree: "Ph.D. in Computer Science",
    school: "KAIST",
    period: "Sep 2019 – Aug 2026",
    note: "Thesis: Facilitating Informed Opinion Formation on Social Issues through Interpretive Scaffolds",
    link: { label: "Dissertation", href: "/dissertation-HyunwooKim.pdf" },
  },
  {
    degree: "M.S. in Computer Science",
    school: "KAIST",
    period: "Aug 2017 – Aug 2019",
    note: "Thesis: PolicyScape: Crowdsourcing Perspectives on Public Policies from Stakeholders",
  },
  {
    degree: "B.S. in Chemistry & Computer Science",
    school: "KAIST",
    period: "Mar 2013 – Aug 2017",
    note: "Magna Cum Laude",
  },
];
