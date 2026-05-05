exports.handler = async function(event) {
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS'
      },
      body: ''
    };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method not allowed' };
  }

  const response = await fetch(
    'https://lhr-1.connectors.camunda.io/694df021-1368-498d-926c-e71adcf62dfe/inbound/appeal-form-submitted',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: event.body
    }
  );

  return {
    statusCode: response.status,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/json'
    },
    body: await response.text()
  };
};
