export default {
  '*.{mjs,ts,astro}': ['eslint --fix --max-warnings 0', 'prettier --write'],
  '*.{css,json,yaml,yml}': 'prettier --write',
};
