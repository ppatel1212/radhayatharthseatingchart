// Admin credentials — change these two values (and the matching ones
// in upload.js) if you ever want to update the login.
const ADMIN_USERNAME = 'yatharthradha';
const ADMIN_PASSWORD = 'yatharthradha';

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method not allowed' };
  }

  try {
    const { username, password } = JSON.parse(event.body || '{}');

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ success: true })
      };
    }

    return {
      statusCode: 401,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ success: false, message: 'Incorrect username or password.' })
    };
  } catch (err) {
    return {
      statusCode: 400,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ success: false, message: 'Bad request.' })
    };
  }
};
