const Task = require('../models/Task');
const Project = require('../models/Project');

const createTask = async (req, res) => {
  try {
    const { title, description, assignedTo, deadline, priority } = req.body;
    const { projectId } = req.params;

    if (!title) {
      return res.status(400).json({ message: 'Task title required' });
    }

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Only project admin can create tasks
    if (project.admin.toString() !== req.userId) {
      return res.status(403).json({ message: 'Only project admin can create tasks' });
    }

    const task = new Task({
      title,
      description,
      project: projectId,
      assignedTo,
      deadline,
      priority: priority || 'medium'
    });

    await task.save();
    await task.populate('assignedTo', 'name email');

    res.status(201).json({ message: 'Task created', task });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create task', error: error.message });
  }
};

const getProjectTasks = async (req, res) => {
  try {
    const { projectId } = req.params;

    const tasks = await Task.find({ project: projectId })
      .populate('assignedTo', 'name email');

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch tasks', error: error.message });
  }
};

const getUserTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ assignedTo: req.userId })
      .populate('project', 'name')
      .populate('assignedTo', 'name email');

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch tasks', error: error.message });
  }
};

const updateTaskStatus = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { status } = req.body;

    if (!['todo', 'inprogress', 'done'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const task = await Task.findById(taskId).populate('project');
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Allow project admin or assigned user to update
    const isProjectAdmin = task.project.admin.toString() === req.userId;
    const isAssigned = task.assignedTo?.toString() === req.userId;

    if (!isProjectAdmin && !isAssigned) {
      return res.status(403).json({ message: 'You can only update your assigned tasks' });
    }

    task.status = status;
    await task.save();
    await task.populate('assignedTo', 'name email');

    res.json({ message: 'Task updated', task });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ message: 'Task updated', task });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update task', error: error.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { taskId } = req.params;

    const task = await Task.findByIdAndDelete(taskId);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete task', error: error.message });
  }
};

module.exports = { createTask, getProjectTasks, getUserTasks, updateTaskStatus, deleteTask };
