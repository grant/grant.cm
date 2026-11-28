/**
 * Career history, most recent first. This is the single source of truth for
 * the job facts the site shows: the experience section renders it, and
 * data/profile.ts derives the current employer and role title from it, so a
 * job change is one edit here (prepend a new entry) plus the plain-text
 * current-work phrase in profile.ts — the homepage copy and the JSON-LD
 * follow automatically.
 */

// No imports: summaries are JSX, handled by the automatic JSX runtime.

/**
 * A single role within an experience.
 */
export interface ExperienceRole {
  title: string; // The role at the company, like "Engineer"
  dateRange: string; // The date range, like "2013-2015"
  shortSummary?: string; // A compact summary for the earlier-experience grid.
  summary?: React.ReactNode; // An optional summary of the experience.
  bullets?: React.ReactNode[]; // An optional list of bullets describing the  element with a description of the experience
  languages: string[]; // The programming languages used.
}

/**
 * A single technical experience.
 */
export interface Experience {
  id: string; // The ID, like "google"
  company: string; // The human-readable name, like "Google"
  roles: ExperienceRole[]; // The roles that the company
  wasStudent?: boolean; // True if the experience was when I was a student
}

/**
 * The list of experiences, from most to least recent.
 */
export const experiences: Experience[] = [
  {
    company: 'Cartesia',
    id: 'cartesia',
    roles: [
      {
        title: 'Member of Technical Staff',
        dateRange: 'Mar 2026 – Present',
        summary: <span>Building real-time voice AI.</span>,
        languages: ['TypeScript', 'React'],
      },
    ],
  },
  {
    company: 'Anon.com',
    id: 'anon',
    roles: [
      {
        title: 'Staff Full-Stack Engineer; Interim Manager',
        dateRange: 'Mar 2024 – Nov 2025',
        summary: (
          <span>
            Led the dashboard, API, and docs for AI web-automation workflows.
          </span>
        ),
        bullets: [
          <span>
            Built API, UI, and docs for the AI developer platform with 3
            engineers.
          </span>,
        ],
        languages: ['TypeScript', 'React', 'Postgres', 'GCP'],
      },
    ],
  },
  {
    company: 'Additive.AI',
    id: 'additive',
    roles: [
      {
        title: 'Member of Technical Staff',
        dateRange: '2023-2024',
        summary: (
          <span>
            Built the web console, tax-PDF pipeline, and Excel workpaper tools.
          </span>
        ),
        bullets: [
          <span>
            Designed and built the frontend web experience for app.additive.ai
          </span>,
          <span>Built PDF generation pipeline for tax documents</span>,
          <span>
            Enhanced Excel workpaper with features such as checkfigures, error
            messages, and a summary page
          </span>,
        ],
        languages: [
          'TypeScript',
          'React',
          'Python',
          'PyMuPDF',
          'Django',
          'Postgres',
          'Docker',
          'GCP',
        ],
      },
    ],
  },
  {
    company: 'Observable',
    id: 'observable',
    roles: [
      {
        title: 'Senior Software Engineer',
        dateRange: '2022-2023',
        summary: (
          <span>
            Shipped social follows/timeline, private viz embeds, and editor
            upgrades on the{' '}
            <a href="https://observablehq.com">data visualization platform</a>.
          </span>
        ),
        bullets: [
          <span>
            Built social identity (the ability to follow accounts and see a
            timeline of user activity)
          </span>,
          <span>
            Improved the core editing experience via a new menu and set of
            recommendations
          </span>,
          <span>
            Enabled Private embeds: The ability to securely share a single
            visualization on other sites
          </span>,
          <span>
            Worked on dashboards. Dozens of enhancements and bug fixes.
          </span>,
        ],
        languages: ['Node', 'TypeScript', 'JavaScript', 'Postgres', 'Heroku'],
      },
    ],
  },
  {
    company: 'Google',
    id: 'google',
    roles: [
      {
        title: 'Software Engineer, Google Cloud, Serverless',
        dateRange: '2021-2022',
        summary: (
          <span>
            Built Cloud Functions and App Engine runtimes, including java17,
            ruby30, and Functions Framework.
          </span>
        ),
        bullets: [
          <span>
            Built serverless runtimes for Google Cloud, App Engine and Cloud
            Functions.
          </span>,
          <span>Created java17 and ruby30 runtimes.</span>,
          <span>Created new features for the Functions Framework.</span>,
        ],
        languages: ['Java', 'Ruby', 'Go', 'Node'],
      },
      {
        title: 'Developer Programs Engineer, Google Cloud, Serverless',
        dateRange: '2019-2021',
        summary: (
          <span>
            Built Functions Framework plus Eventarc and Cloud Workflows
            developer experience.
          </span>
        ),
        bullets: [
          <span>
            Led and built <strong>Google Cloud Functions</strong> computing
            strategy through the Functions Framework. Built 7 open source
            function runtimes in collaboration with language experts:{' '}
            <a href="https://git.io/gcfff">git.io/gcfff</a>
          </span>,
          <span>
            Built <strong>Eventarc</strong> devX: Google CloudEvents repos
            generated client libraries and samples.
          </span>,
          <span>
            Built <strong>Cloud Workflows</strong> devX: IDE autocompletion, API
            client libraries, and samples.
          </span>,
          <span>
            <strong>International speaker</strong> for Google Cloud. Spoke at
            over <b>30</b> developer events in 12 countries
            (USA/CAN/LatAm/Europe/SEA). Audiences between 20 and 500 developers.{' '}
            <a href="https://github.com/grant/talks"></a>
          </span>,
        ],
        languages: [
          'Node',
          'Python',
          'Go',
          'Java',
          'Ruby',
          'PHP',
          '.NET',
          'Dart',
          'C++',
        ],
      },
      {
        title: 'Developer Programs Engineer, Google Workspace (G Suite)',
        dateRange: '2017-2019',
        summary: (
          <span>
            Created clasp, the Apps Script CLI (25k+ req/day), and Workspace API
            samples.
          </span>
        ),
        bullets: [
          <span>
            Designed, built, launched the <strong>Apps Script CLI</strong>,{' '}
            <a href="https://github.com/google/clasp">google/clasp</a>. Sees
            25k+ req/day. Used by thousands of devs building add-ons.
          </span>,
          <span>
            Created GitHub org,{' '}
            <a href="https://github.com/googleworkspace">googleworkspace</a>.
            Built API samples for Sheets, Slides, Drive, and other products.
          </span>,
        ],
        languages: [
          'Node',
          'Python',
          'Go',
          'Java',
          'Ruby',
          'PHP',
          '.NET',
          'Apps Script',
        ],
      },
    ],
  },
  {
    company: 'Sift Science',
    id: 'sift',
    roles: [
      {
        title: 'Software Engineer',
        dateRange: '2016-2017',
        summary: (
          <span>
            Built features for the fraud APIs and web console, including
            workflows, enhanced payment and social profile data, and Mixpanel
            tracking.
          </span>
        ),
        languages: ['Java', 'React', 'SCSS'],
      },
    ],
  },
  {
    company: 'Google',
    id: 'google',
    wasStudent: true,
    roles: [
      {
        title: 'Software Engineer Intern',
        dateRange: 'Summer 2015',
        shortSummary: 'Android app validation',
        summary: (
          <span>
            Designed and developed an Android device validator that dramatically
            reduces the number of failed app submission for Android Auto, TV,
            and Wear. The validator detects common app issues during develop
            time in Android Studio and submission time in the Play Store by 40%.{' '}
            <a href="http://git.io/Je2NQ">git.io/Je2NQ</a>
          </span>
        ),
        languages: ['Java', 'C++'],
      },
    ],
  },
  {
    company: 'Sift Science',
    id: 'sift',
    wasStudent: true,
    roles: [
      {
        title: 'Software Engineer Intern',
        dateRange: 'Winter 2015',
        shortSummary: 'Fraud tooling and visualization',
        summary: (
          <span>
            Built historical fraud-score visualization, backend and frontend
            feature-gating and pricing changes, and a redesigned user details
            page.
          </span>
        ),
        languages: ['Java', 'Maven', 'HBase', 'React', 'SCSS', 'D3'],
      },
    ],
  },
  {
    company: 'LinkedIn',
    id: 'linkedin',
    wasStudent: true,
    roles: [
      {
        title: 'Software Engineer Intern',
        dateRange: 'Summer 2014',
        shortSummary: 'Globalized skills search',
        summary: (
          <span>
            Built the server-side infrastructure for internationalizing skills
            so recruiters could find professionals around the world independent
            of language. The feature affected over 60 million page views per
            month and 320+ million members.
          </span>
        ),
        languages: [
          'Java',
          'Kafka',
          'Avro',
          'Pig',
          'MapReduce',
          'Rest.li',
          'Ruby',
        ],
      },
    ],
  },
  {
    company: 'Facebook',
    id: 'fb',
    wasStudent: true,
    roles: [
      {
        title: 'Open Academy - Socket.IO',
        dateRange: "Jan–June '14",
        shortSummary: 'Socket.IO example app',
        summary: (
          <span>
            Selected for the Open Academy Program to contribute to open source.
            Created Socket.IO's official example app{' '}
            <a href="http://socket.io/demos/chat/">Socket.IO Chat </a>. This
            example is used to teach newcomers how to use Socket.IO from
            scratch.
          </span>
        ),
        bullets: [
          <span>
            Here's a <a href="https://cloudup.com/cMrYoTieM0c">video demo </a>of
            the app given by Socket.IO's founder{' '}
            <a href="https://github.com/rauchg">Guillermo Rauch</a>.
          </span>,
        ],
        languages: ['JavaScript', 'Websockets'],
      },
    ],
  },
  {
    company: 'Tableau',
    id: 'tableau',
    wasStudent: true,
    roles: [
      {
        title: 'Software Engineer Intern',
        dateRange: 'Summer 2013',
        shortSummary: 'Dashboard transparency and API',
        summary: (
          <span>
            Designed and implemented two flagship features for big-data
            visualization software.
          </span>
        ),
        bullets: [
          <span>
            Fully built{' '}
            <a href="http://www.tableausoftware.com/new-features/dashboard-transparency">
              transparent objects{' '}
            </a>
            (e.g. legends, images, text regions) for Tableau’s web visualization
            engine. Feature shipped and was demoed live in front of 3,000
            customers at Tableau’s Customer Conference 2013. Also codeveloped
            support for high dpi vizes.
          </span>,
          <span>
            Developed Tableau’s #1 customer request{' '}
            <a href="http://www.tableausoftware.com/new-features/javascript-api">
              JavaScript API
            </a>{' '}
            feature: the ability to get a viz’s data programmatically (via
            getUnderlyingDataAsync and getSummaryDataAsync API commands) with
            the ability to support data cubes.
          </span>,
        ],
        languages: ['Script#', 'Java', 'C++'],
      },
    ],
  },
  {
    company: 'Nor1',
    id: 'nor1',
    wasStudent: true,
    roles: [
      {
        title: 'Software Engineer Intern',
        dateRange: 'Summer 2012',
        shortSummary: 'Hotel inventory applications',
        summary: (
          <span>
            Built comprehensive web applications doing both front-end and
            back-end development:
          </span>
        ),
        bullets: [
          <span>
            Created a spreadsheet-like web application that allows hotel
            property managers to input current hotel inventory into Nor1’s
            analytical engine.
          </span>,
          <span>
            Built a live data feed web application that processed data from
            database records and presented the interpreted data in a
            user-friendly, easy-to-read live feed of real-time data.
          </span>,
        ],
        languages: ['CakePHP', 'JS'],
      },
    ],
  },
  {
    company: 'Kongregate',
    id: 'kongregate',
    wasStudent: true,
    roles: [
      {
        title: 'Game Developer',
        dateRange: '2008-2011',
        shortSummary: 'Indie Flash games',
        summary: (
          <span>
            Developed indie Flash games such as{' '}
            <a href="http://www.kongregate.com/games/creeplover/cellular-warfare">
              Cellular Warfare{' '}
            </a>
            and{' '}
            <a href="http://www.kongregate.com/games/granttimmerman/the-four-elements">
              The Four Elements.
            </a>
          </span>
        ),
        languages: ['ActionScript', 'Kongregate API'],
      },
    ],
  },
];

/**
 * The current job: the most recent non-student entry. Throws at build time
 * if the list ever has no current entry, instead of serving a stale or
 * empty employer.
 */
const current = experiences.find(experience => !experience.wasStudent);
if (!current) {
  throw new Error(
    'data/experience: no non-student experience entry; cannot derive the current job',
  );
}
export const currentExperience = current;

const firstRole = current.roles[0];
if (!firstRole) {
  throw new Error(
    `data/experience: experience "${current.company}" has no roles; cannot derive the current job title`,
  );
}
export const currentRole = firstRole;
