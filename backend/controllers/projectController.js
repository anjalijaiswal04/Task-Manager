const Project = require('../models/Project');
const User = require('../models/User');

const createProject = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Project name required' });
    }

    const project = new Project({
      name,
      description,
      admin: req.userId,
      members: [req.userId]
    });

    await project.save();
    await project.populate('admin members', 'name email');

    res.status(201).json({ message: 'Project created', project });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create project', error: error.message });
  }
};

const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      members: req.userId
    }).populate('admin members', 'name email');

    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch projects', error: error.message });
  }
};

const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('admin members', 'name email');

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch project', error: error.message });
  }
};

const addMember = async (req, res) => {
  try {
    const { email } = req.body;
    const projectId = req.params.id;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    if (project.admin.toString() !== req.userId) {
      return res.status(403).json({ message: 'Only admin can add members' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (project.members.includes(user._id)) {
      return res.status(400).json({ message: 'User already a member' });
    }

    project.members.push(user._id);
    await project.save();
    await project.populate('admin members', 'name email');

    res.json({ message: 'Member added', project });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add member', error: error.message });
  }
};

const removeMember = async (req, res) => {
  try {
    const { userId } = req.body;
    const projectId = req.params.id;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    if (project.admin.toString() !== req.userId) {
      return res.status(403).json({ message: 'Only admin can remove members' });
    }

    project.members = project.members.filter(id => id.toString() !== userId);
    await project.save();
    await project.populate('admin members', 'name email');

    res.json({ message: 'Member removed', project });
  } catch (error) {
    res.status(500).json({ message: 'Failed to remove member', error: error.message });
  }
};

const updateProject = async (req, res) => {
  try {
    const { name, description } = req.body;
    const projectId = req.params.id;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    if (project.admin.toString() !== req.userId) {
      return res.status(403).json({ message: 'Only admin can update project' });
    }

    if (name) project.name = name;
    if (description !== undefined) project.description = description;

    await project.save();
    await project.populate('admin members', 'name email');

    res.json({ message: 'Project updated', project });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update project', error: error.message });
  }
};

const deleteProject = async (req, res) => {
  try {
    const projectId = req.params.id;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    if (project.admin.toString() !== req.userId) {
      return res.status(403).json({ message: 'Only admin can delete project' });
    }

    await Project.findByIdAndDelete(projectId);
    res.json({ message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete project', error: error.message });
  }
};

module.exports = { createProject, getProjects, getProjectById, addMember, removeMember, updateProject, deleteProject };
