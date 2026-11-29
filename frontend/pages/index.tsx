import Head from 'next/head';
import Layout from '../components/layout';
import {personJsonLd, profileName} from '../data/profile';
import SectionHeader from './home/section/header';
import SectionAbout from './home/section/about';
import SectionProjects from './home/section/projects';
import SectionExperience from './home/section/experience';
import SectionFooter from './home/section/footer';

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
