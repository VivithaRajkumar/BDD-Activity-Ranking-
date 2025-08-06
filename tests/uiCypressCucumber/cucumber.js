module.exports = {
  default: {
    require: [
      'features/step_definitions/bdd.js'
    ],
    'format': [
      'progress',
      'json:reports/cucumber_report.json'
    ],
    'publish-quiet': true,
    'tags': '@smoke',
    'timeout': 30000,
    'paths': [
      'features/**/*.feature'
    ]
  }
};