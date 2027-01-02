'use strict';

const resetCache = require('resnap')();

/**
 * @see AWS::Serverless::Function
 */
exports.handler = async (event) => {
  const {request, response} = event.Records[0].cf;

  resetCache(); // Isolate E2E tests.

  const Router = require(`${process.cwd()}/src/Router`);
  const router = new Router(request, response);
  router.setPrefix('/api');

  // Middleware (order is important).
  router.use(function(req, res) {
    if (req.method() === 'CONNECT') {
      res.status(405).send();
    }
  });

  // Send root response.
  router.get('/', function(req, res) {
    res.status(501).send();
  });

  // .. everything else.
  router.default(function(req, res) {
    res.status(404).send();
  });

  return await router.response();
};
