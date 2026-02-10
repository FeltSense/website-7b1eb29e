import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F0F7F9',
          100: '#E1EFF3',
          200: '#C3DFE7',
          300: '#A5CFDB',
          400: '#87BFCF',
          500: '#5FA4B8',
          600: '#4C8393',
          700: '#39626E',
          800: '#26414A',
          900: '#132125',
        },
        secondary: {
          50: '#F5F8F7',
          100: '#EBF1EF',
          200: '#D7E3DF',
          300: '#C3D5CF',
          400: '#AFC7BF',
          500: '#87AFA0',
          600: '#6C8C80',
          700: '#516960',
          800: '#364640',
          900: '#1B2320',
        },
        accent: {
          50: '#FDF7F0',
          100: '#FBEFE1',
          200: '#F7DFC3',
          300: '#F3CFA5',
          400: '#EFBF87',
          500: '#E39F5A',
          600: '#B67F48',
          700: '#885F36',
          800: '#5B4024',
          900: '#2D2012',
        },
      },
    },
  },
  plugins: [],
};

export default config;
