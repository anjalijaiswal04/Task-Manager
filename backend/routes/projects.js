const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const {
  createProject,
  getProjects,
  getProjectById,
  addMember,
  removeMember,
  updateProject,
  deleteProject
} = require('../controllers/projectController');

router.post('/', auth, createProject);
router.get('/', auth, getProjects);
router.get('/:id', auth, getProjectById);
router.patch('/:id', auth, updateProject);
router.delete('/:id', auth, deleteProject);
router.post('/:id/members', auth, addMember);
router.delete('/:id/members', auth, removeMember);

module.exports = router;
