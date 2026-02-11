const express = require('express');

const buildCrudRoutes = (controller) => {
  const router = express.Router();
  router.post('/', controller.create);
  router.get('/', controller.getAll);
  router.get('/:id', controller.getOne);
  router.put('/:id', controller.update);
  router.delete('/:id', controller.remove);
  return router;
};

module.exports = buildCrudRoutes;
