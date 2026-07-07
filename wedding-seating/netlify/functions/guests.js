const { connectLambda, getStore } = require('@netlify/blobs');

exports.handler = async (event) => {
  if (event.httpMethod !== 'GET') {
    return { statusCode: 405, body: 'Method not allowed' };
  }

  try {
    connectLambda(event);
    const store = getStore('wedding-data');
    const guests = (await store.get('guestlist', { type: 'json' })) || [];
    const meta = (await store.get('meta', { type: 'json' })) || null;

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
      body: JSON.stringify({ guests, meta })
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ guests: [], message: 'Server error: ' + err.message })
    };
  }
};
