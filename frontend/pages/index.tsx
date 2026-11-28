import Head from 'next/head';
import Layout, {siteTitle, personJsonLd} from '../components/layout';
import SectionHeader from './home/section/header';
import SectionAbout from './home/section/about';
import SectionProjects from './home/section/projects';
import SectionExperience from './home/section/experience';
import SectionFooter from './home/section/footer';

export default function Home() {
  return (
    <Layout>
      <Head key="head">
        <title>{siteTitle}</title>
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
        <SectionFooter key="footer" />
      </main>
    </Layout>
  );
}
