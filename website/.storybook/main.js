/** Storybook renders the same template functions the build uses, so stories cannot drift from the site. */
export default {
  framework: { name: '@storybook/html-vite', options: {} },
  stories: ['../src/**/*.mdx', '../src/**/*.stories.js'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  staticDirs: ['../public'],
  viteFinal: (config) => ({ ...config, publicDir: false }),
};
