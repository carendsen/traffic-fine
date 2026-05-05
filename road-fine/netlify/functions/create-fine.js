exports.handler = async function(event) {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  const webhookUrl = process.env.CAMUNDA_CREATE_FINE_URL;
  if (!webhookUrl) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'CAMUNDA_CREATE_FINE_URL env var not configured' })
    };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: event.body
    });

    return {
      statusCode: response.status,
      headers,
      body: await response.text()
    };
  } catch (err) {
    console.error('Webhook error:', err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Failed to send fine to webhook', detail: err.message })
    };
  }
};
