const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');
const {
  createProject,
  getProjects,
  getProjectById,
  addMember,
  removeMember
} = require('../controllers/projectController');

router.post('/', auth, createProject);
router.get('/', auth, getProjects);
router.get('/:id', auth, getProjectById);
router.post('/:id/members', auth, addMember);
router.delete('/:id/members', auth, removeMember);

module.exports = router;
