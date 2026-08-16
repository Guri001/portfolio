// ---------------------------------------------------------------------------
// All content for the site lives in this file. Edit here, nowhere else.
// Anything marked TODO is a placeholder — replace it with your own details.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Gurvinder Singh",
  // Short label used for the header logo (usually your first name).
  shortName: "Gurvinder",
  role: "TODO: Your Role", // e.g. "Software Engineer"
  tagline: "TODO: One line on what you build", // shown in metadata / SEO
  location: "TODO: City, Country",
  phone: "", // leave "" to hide the phone number everywhere
  email: "gurvinder.singh@vegavid.com",
  linkedin: "https://linkedin.com/in/TODO",
  github: "https://github.com/TODO",
  instagram: "",
  // Drop your CV in public/ and put the filename here. Leave "" to hide the
  // download button.
  resume: "",
  // Drop your photo in public/ and put the filename here. Leave "" to show
  // your initials instead.
  headshot: "",
};

export const summary = {
  text: `TODO: First paragraph — who you are and the kind of problems you like solving.

TODO: Second paragraph — what you have specialised in, with concrete examples.

TODO: Third paragraph — how you work with a team, and what you care about.`,
  // Four headline numbers shown as cards under the summary.
  highlights: [
    { metric: "TODO", label: "TODO: what this number means" },
    { metric: "TODO", label: "TODO: what this number means" },
    { metric: "TODO", label: "TODO: what this number means" },
    { metric: "TODO", label: "TODO: what this number means" },
  ],
};

export const experiences = [
  {
    company: "TODO: Company",
    role: "TODO: Your title",
    duration: "TODO: Mon YYYY – Mon YYYY",
    location: "TODO: City, Country",
    projects: [
      {
        title: "TODO: Project name",
        description: "TODO: What you built and why it mattered.",
        tech: ["TODO"],
        outcomes: ["TODO: A measurable result"],
      },
    ],
  },
];

export const skills = [
  {
    category: "Programming",
    items: ["TODO"],
  },
  {
    category: "Technologies / Frameworks / Dev Tools",
    items: ["TODO"],
  },
  {
    category: "Core Competencies",
    items: ["TODO"],
  },
];

export const education = {
  degree: "TODO: Degree",
  school: "TODO: Institution",
  duration: "TODO: YYYY – YYYY",
  location: "TODO: City, Country",
  cgpa: "", // leave "" to hide the grade pill
};

export const achievements = [
  "TODO: An achievement worth leading with",
];

export const hobbies = {
  primary: {
    title: "TODO: Your main interest",
    description: "TODO: A couple of sentences on why it matters to you.",
    tags: ["TODO"],
    link: "", // leave "" to hide the button
    linkLabel: "",
  },
  secondary: {
    title: "TODO: Another interest",
    description: "TODO: A couple of sentences.",
    // Names shown in the little "Now Playing" style panel.
    artists: ["TODO"],
    link: "",
    linkLabel: "",
  },
  // Three small cards at the bottom of the section.
  extras: [
    {
      title: "TODO: Interest",
      description: "TODO: One line.",
      icon: "feather" as const,
    },
    {
      title: "TODO: Interest",
      description: "TODO: One line.",
      icon: "book" as const,
    },
    {
      title: "TODO: Interest",
      description: "TODO: One line.",
      icon: "utensils" as const,
    },
  ],
};

// `subtitle` shows on the navigation card (desktop sidebar); `intro` shows
// under the heading once the section is open.
export const sectionCopy = {
  about: {
    subtitle: "Summary, impact metrics & quick links",
  },
  experience: {
    subtitle: "Roles, projects & outcomes",
    heading: "Experience",
    intro: "Where I've worked and what I shipped.",
  },
  skills: {
    subtitle: "Languages, frameworks & competencies",
    heading: "Skills Matrix",
    intro: "The toolkit I reach for.",
  },
  education: {
    subtitle: "Degree, achievements & milestones",
    heading: "Education & Achievements",
    intro: "Academic foundation and standout milestones.",
  },
  hobbies: {
    subtitle: "Life outside of work",
    heading: "Beyond the Code",
    intro: "The things that keep me balanced, inspired, and curious.",
  },
  contact: {
    subtitle: "Email, phone & social links",
    heading: "Get in Touch",
    intro: "Open to opportunities, collaborations, and good conversations.",
  },
};
