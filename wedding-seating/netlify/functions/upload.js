const { connectLambda, getStore } = require('@netlify/blobs');

// Must match login.js
const ADMIN_USERNAME = 'yatharthradha';
const ADMIN_PASSWORD = 'yatharthradha';

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method not allowed' };
  }

  try {
    connectLambda(event);

    const payload = JSON.parse(event.body || '{}');
    const { username, password, guests } = payload;

    if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
      return {
        statusCode: 401,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ success: false, message: 'Not authorized.' })
      };
    }

    if (!Array.isArray(guests)) {
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ success: false, message: 'Guest list missing or invalid.' })
      };
    }

    // Clean + sort by first name alphabetically (then last name as a tiebreaker)
    const cleaned = guests
      .map((g) => ({
        firstName: String(g.firstName || '').trim(),
        lastName: String(g.lastName || '').trim(),
        cityState: String(g.cityState || '').trim(),
        table: String(g.table || '').trim()
      }))
      .filter((g) => g.firstName.length > 0);

    cleaned.sort((a, b) => {
      const byFirst = a.firstName.localeCompare(b.firstName, undefined, { sensitivity: 'base' });
      if (byFirst !== 0) return byFirst;
      return a.lastName.localeCompare(b.lastName, undefined, { sensitivity: 'base' });
    });

    const store = getStore('wedding-data');
    await store.setJSON('guestlist', cleaned);
    await store.setJSON('meta', {
      updatedAt: new Date().toISOString(),
      count: cleaned.length
    });

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ success: true, count: cleaned.length })
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ success: false, message: 'Server error: ' + err.message })
    };
  }
};
