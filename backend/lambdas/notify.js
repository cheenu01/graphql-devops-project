exports.handler = async (event) => {
  const body = typeof event.body === 'string' ? JSON.parse(event.body) : (event || {});
  const service = body.service || 'graphql-devops-server';
  const status = body.status || 'SUCCESS';

  const response = {
    message: Deployment event processed for ${service},
    status,
    timestamp: new Date().toISOString()
  };

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(response)
  };
};
