'use strict';

// Load modules.
const contentNegotiation = require(`${PACKAGE_ROOT}/test/e2e/handler/middleware/ContentNegotiation`);

/**
 * @export {Object}
 */
module.exports = {
  middleware: contentNegotiation, // test single value

  /**
   * GET /api/<path>
   */
  index (req, res) {
    res.setHeader('Content-Type', 'text/html');
    res.status(200).send('foo:index');
  },

  /**
   * PUT /api/<path>
   */
  create (req, res) {
    res.setHeader('Content-Type', 'text/html');
    res.status(201).send('foo:create');
  },

  /**
   * PATCH /api/<path>
   */
  update (req, res) {
    res.setHeader('Content-Type', 'text/html');
    res.status(204).send('foo:update');
  },

  /**
   * DELETE /api/<path>
   */
  delete (req, res) {
    res.setHeader('Content-Type', 'text/html');
    res.status(410).send('foo:delete');
  },

  /**
   * POST /api/<path>
   */
  submit (req, res) {
    res.setHeader('Content-Type', 'text/html');
    res.status(200).send('foo:submit');
  }
};
