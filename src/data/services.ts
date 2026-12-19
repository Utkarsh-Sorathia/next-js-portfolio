import { IServiceItem } from "@/interfaces";

// The middle icon (index 2) is the one shown in the mobile accordion header.
const services: IServiceItem[] = [
  {
    id: "business-websites",
    title: "Business Websites",
    icons: [
      "/skills/html.svg",
      "/skills/react.svg",
      "/skills/nextjs.webp",
      "/skills/tailwind.svg",
      "/skills/strapi.svg",
    ],
    shortDescription: "Fast, mobile-friendly websites that explain your business clearly.",
    description:
      "A website that tells visitors what you do, who it's for and how to reach you. I build responsive sites that load quickly, are set up for search engines, and can include a content editor so you can update pages yourself.",
  },
  {
    id: "custom-web-applications",
    title: "Custom Web Applications",
    icons: [
      "/skills/redux.svg",
      "/skills/nextjs.webp",
      "/skills/react.svg",
      "/skills/typescript.svg",
      "/skills/mongodb.svg",
    ],
    shortDescription: "Dashboards, admin panels and tools built around your workflow.",
    description:
      "When spreadsheets and off-the-shelf tools stop fitting, I build software around the way you work: admin panels, dashboards, customer portals and first versions of new products. We start with the features you need most and add the rest step by step.",
  },
  {
    id: "mobile-apps",
    title: "Mobile Apps",
    icons: [
      "/skills/typescript.svg",
      "/skills/expo.svg",
      "/skills/react-native.svg",
      "/skills/firebase.svg",
      "/skills/google-admob.webp",
    ],
    shortDescription: "Android apps built with React Native, from idea to launch.",
    description:
      "I build mobile apps with React Native and Expo, from the first screen to a published release. I've shipped 24 apps to Google Play, including offline games and real-time multiplayer. The same codebase can also be a starting point for an iOS version.",
  },
  {
    id: "backend-apis",
    title: "Backend & APIs",
    icons: [
      "/skills/socket-io.webp",
      "/skills/express.svg",
      "/skills/nodejs.svg",
      "/skills/mongodb.svg",
      "/skills/postgresql.svg",
    ],
    shortDescription: "Secure APIs, logins and databases behind your website or app.",
    description:
      "The part your users never see but always rely on. I build APIs, secure logins, databases and real-time features with Node.js, and connect your product to the other services you use. The code is organised so another developer can pick it up later.",
  },
  {
    id: "play-store-release",
    title: "Play Store Release & App Fixes",
    icons: [
      "/skills/react-native.svg",
      "/skills/expo.svg",
      "/skills/play-console-blue.webp",
      "/skills/android-studio.webp",
      "/skills/google-admob.webp",
    ],
    shortDescription: "Help with failed builds, store listings and Google Play releases.",
    description:
      "Is your app finished but not live, or has an update stopped building? I can help with Android build errors, app signing, store listings, Data Safety forms, ad consent and staged rollouts. It's the same release process I've used for 24 published apps.",
  },
  {
    id: "maintenance-support",
    title: "Maintenance & Support",
    icons: [
      "/skills/nodejs.svg",
      "/skills/react.svg",
      "/skills/git.svg",
      "/skills/nextjs.webp",
      "/skills/react-native.svg",
    ],
    shortDescription: "Bug fixes, speed improvements and new features for existing products.",
    description:
      "Already have a website or app that needs attention? I can fix bugs, improve slow pages, update old packages and add features without rebuilding everything. I'll read the existing code first, then tell you what needs fixing now and what can wait.",
  },
];

export default services;
