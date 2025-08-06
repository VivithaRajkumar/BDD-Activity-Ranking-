const request = require('supertest');
const app = require('../../path/to/your/app'); // adjust path to your server app

describe('Weather-Based Activity Ranking API', () => {
  // Happy Path: Valid UK city returns correct structure
  test('GET /api/weather-activities?city=London returns ranked activities', async () => {
    const res = await request(app)
      .get('/api/weather-activities')
      .query({ city: 'London' })
      .expect(200);

    expect(Array.isArray(res.body.activities)).toBe(true);
    expect(res.body.activities.length).toBeGreaterThan(0);

    // Check each activity has Date, Activity, Rank, Reasoning
    res.body.activities.forEach(activity => {
      expect(activity).toHaveProperty('date');
      expect(activity).toHaveProperty('activity');
      expect(activity).toHaveProperty('rank');
      expect(activity.rank).toBeGreaterThanOrEqual(1);
      expect(activity.rank).toBeLessThanOrEqual(10);
      expect(activity).toHaveProperty('reasoning');
    });
  });

  // Edge Case: Non-UK city returns no suggestions and error message
  test('GET /api/weather-activities?city=Paris returns 400 error', async () => {
    const res = await request(app)
      .get('/api/weather-activities')
      .query({ city: 'Paris' })
      .expect(400);

    expect(res.body.message).toBe('Only UK cities and towns are supported.');
  });

  // Error Handling: Invalid input returns 422 or 400 with error message
  test.each([
    'Tokyo',
    '123London',
  ])('GET /api/weather-activities?city=%s returns 400 or 422 with error', async (input) => {
    const res = await request(app)
      .get('/api/weather-activities')
      .query({ city: input });

    expect([400, 422]).toContain(res.statusCode);
    expect(res.body.message).toBe(
      'Unsupported location: Only UK cities allowed. Please check the City or Town name and try again'
    );
  });
});
