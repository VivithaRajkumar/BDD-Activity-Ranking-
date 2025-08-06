module.exports = {
  default: {
    require: [
      'tests/uiCypressCucumber/step_definitions/bdd.js'
    ],
    format: [
      'progress',
      'json:reports/cucumber_report.json'
    ],
    'publish-quiet': true,
    tags: '@smoke',
    timeout: 30000,
    paths: [
      'tests/uiCypressCucumber/features/**/*.feature'
    ]
  }
};
