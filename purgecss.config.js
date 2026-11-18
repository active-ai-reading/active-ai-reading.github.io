module.exports = {
  content: ["_site/**/*.html", "_site/**/*.js"],
  css: ["_site/assets/css/*.css"],
  output: "_site/assets/css/",
  skippedContentGlobs: ["_site/assets/**/*.html"],
  // Course classes that may be injected by JS or appear conditionally in a fresh semester must survive the purge.
  safelist: {
    greedy: [
      /^header-problems/,
      /^write-/,
      /^profile-link/,
      /^before-after/,
      /^role-/,
      /^post-card/,
      /^paper-card/,
      /^person-/,
      /^now-badge/,
      /^is-current/,
      /^is-past/,
      /^filter-/,
      /^explore-/,
      /^course-drawer/,
      /^start-here/,
      /^share-/,
    ],
  },
};
