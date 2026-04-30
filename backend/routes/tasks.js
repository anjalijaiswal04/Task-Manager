const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const {
  createTask,
  getProjectTasks,
  getUserTasks,
  updateTaskStatus,
  deleteTask
} = require('../controllers/taskController');

router.post('/:projectId', auth, createTask);
router.get('/project/:projectId', auth, getProjectTasks);
router.get('/user/tasks', auth, getUserTasks);
router.patch('/:taskId/status', auth, updateTaskStatus);
router.delete('/:taskId', auth, deleteTask);

module.exports = router;
