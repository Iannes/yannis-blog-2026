import authorAvatar from "../../public/images/author/author.png";
export const siteConfig = {
  name: "Yannis Spyrou",
  description:
    "I am a frontend engineer, experienced with all development cycle stages on several web projects. Currently working with React, TypeScript, Gatsby & Next.",
  author: "iannes",
  authorImage: authorAvatar,
  social: {
    github: "https://github.com/iannes/",
    twitter: "https://x.com/SpyrouYannis",
    facebook: "https://www.linkedin.com/in/yannis-spyrou-8624ab25/",
  },
};

export type SiteConfig = typeof siteConfig;
