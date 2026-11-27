
import Hero from "@/Components/v2/home/Hero";
import Work from "@/Components/v2/home/Work";
import About from "@/Components/v2/home/About";
import Experience from "@/Components/v2/home/Experience";
import Services from "@/Components/v2/home/Services";
import Stack from "@/Components/v2/home/Stack";
import Contact from "@/Components/v2/home/Contact";

import {
  getPersonSchema,
  getWebSiteSchema,
  getProfilePageSchema,
  getFAQSchema,
  getSiteNavigationSchema,
  getProfessionalServiceSchema,
  getServiceSchema,
  getProjectSchema
} from "@/utils/structuredData";

import { getSettings } from "@/utils/getSettings";
import { baseURL } from "@/utils/api";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: baseURL,
    types: {
      "application/rss+xml": `${baseURL}/rss.xml`,
    },
  },
};

const Home = async () => {
  const settings = await getSettings();

  return (
    <>
      {/* Structural Data for Home Page Only */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getPersonSchema()),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getWebSiteSchema()),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getProfilePageSchema()),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getFAQSchema()),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getSiteNavigationSchema()),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getProfessionalServiceSchema()),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getServiceSchema()),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getProjectSchema()),
        }}
      />

      <Hero isOpenToWork={settings.openToWork} />
      <Work />
      <About />
      <Experience />
      <Services />
      <Stack />
      <Contact />
    </>
  )
}

export default Home
