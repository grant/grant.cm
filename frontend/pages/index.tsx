import Head from 'next/head';
import Layout from '../components/layout';
import {personJsonLd, profileName} from '../data/profile';
import SectionHeader from '../components/home/header';
import SectionAbout from '../components/home/about';
import SectionProjects from '../components/home/projects';
import SectionExperience from '../components/home/experience';
import SectionFooter from '../components/home/footer';

export default function Home() {
  return (
    <Layout>
      <Head key="head">
        <title>{profileName}</title>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{__html: JSON.stringify(personJsonLd)}}
        />
      </Head>
      <main id="main-content" tabIndex={-1}>
        <SectionHeader key="header" />
        <SectionAbout key="about" />
        <SectionExperience key="experience" />
        {/* TODO: Talks */}
        <SectionProjects key="projects" />
      </main>
      {/* Footer lives outside <main>: a <footer> nested in <main> loses its
          contentinfo landmark role, and the skip-link target is the main
          content, not the footer. */}
      <SectionFooter key="footer" />
    </Layout>
  );
}
