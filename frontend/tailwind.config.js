/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        white: {
          DEFAULT: 'rgb(255, 255, 255)',
          dark: 'rgb(225, 225, 225)',
        },
        gray: {
          light: 'rgb(190, 190, 190)',
          DEFAULT: 'rgb(119, 119, 119)',
          dark: 'rgb(65, 64, 61)',
        },
        black: {
          light: 'rgb(34, 34, 34)',
          DEFAULT: 'rgb(24, 24, 24)',
        },
        brown: {
          DEFAULT: 'rgb(119, 107, 93)',
        },
        primary: {
          light: 'rgb(242, 144, 135)',
          DEFAULT: 'rgb(234, 95, 78)',
          dark: 'rgb(160, 47, 42)',
          start: 'rgb(200, 60, 50)',
          end: 'rgb(255, 160, 140)',
        },
        orange: {
          lightest: '#f3bd96',
          light: '#eda169',
          DEFAULT: 'rgb(232, 132, 59)',
          dark: '#d76919',
          projectStart: 'rgb(208, 119, 53)',
          projectEnd: 'rgb(255, 145, 65)',
        },
        yellow: {
          DEFAULT: 'rgb(255, 236, 132)',
        },
        green: {
          DEFAULT: 'rgb(138, 192, 158)',
        },
        aqua: {
          DEFAULT: 'rgb(100, 200, 200)',
        },
        secondary: {
          DEFAULT: 'rgb(145, 207, 215)',
          light: 'rgb(173, 223, 230)',
          dark: 'rgb(73, 161, 167)',
          start: 'rgb(58, 130, 137)',
          surfaceStart: 'rgb(36, 87, 92)',
          surfaceEnd: 'rgb(52, 119, 126)',
        },
        navy: {
          DEFAULT: 'rgb(45, 62, 82)',
        },
        paper: {
          DEFAULT: 'rgb(247, 244, 239)',
        },
        ink: {
          DEFAULT: 'rgb(31, 41, 51)',
        },
        muted: {
          DEFAULT: 'rgb(216, 210, 200)',
        },
        purple: {
          DEFAULT: 'rgb(183, 143, 216)',
        },
      },
      fontSize: {
        xhuge: '130px',
        huge: '100px',
        xxlarge: '80px',
        xlarge: '50px',
        large: '40px',
        medium: '26px',
        small: '16px',
        xsmall: '12px',
        xxsmall: '8px',
      },
      transitionDuration: {
        normal: '200ms',
      },
      fontFamily: {
        montserrat: [
          'var(--font-montserrat)',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        normal: [
          'var(--font-open-sans)',
          'Helvetica Neue Thin',
          'HelveticaNeue-Thin',
          'helvetica neue',
          'helvetica',
          'arial',
          'lucida grande',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
