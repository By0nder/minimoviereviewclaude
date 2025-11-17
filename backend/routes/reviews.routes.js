const express = require('express');
const router = express.Router();
const controller = require('../controllers/reviews.controller');

router.get('/reviews', controller.getAll);
router.get('/reviews/:movieId', controller.getByMovie);
router.post('/reviews', controller.create);
router.put('/reviews/:id', controller.update);
router.delete('/reviews/:id', controller.remove);

module.exports = router;
