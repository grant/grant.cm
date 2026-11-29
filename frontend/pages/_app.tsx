import '../styles/globals.css';
import {Montserrat, Open_Sans} from 'next/font/google';
import {AppProps} from 'next/app';

// Self-hosted via next/font: the font files are downloaded at build time and
// served with the rest of the static assets, so no font request leaves the
// browser for Google. `display: 'swap'` (the default) renders text
// immediately in a fallback face. The CSS variables are referenced by the
// `font-montserrat` / `font-normal` families in tailwind.config.js, and the
// wrapper sets the app-wide font family.
const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-montserrat',
  display: 'swap',
});

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-open-sans',
  display: 'swap',
});

/**
 * The base component for the whole app.
 */
export default function App({Component, pageProps}: AppProps) {
  return (
    <div
      className={`${montserrat.variable} ${openSans.variable} font-montserrat`}
    >
      <Component {...pageProps} />
    </div>
  );
}
