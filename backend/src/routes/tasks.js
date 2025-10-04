const express = require('express');
const router = express.Router();
const verifyToken = require('../middlewares/auth');
const taskController = require('../controllers/taskController');

router.use(verifyToken);

router.get('/', taskController.getTasks);
router.post('/', taskController.createTask);
router.put('/:taskId', taskController.updateTask);
router.delete('/:taskId', taskController.deleteTask);

module.exports = router;
