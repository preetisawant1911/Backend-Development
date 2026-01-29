const express = require('express');
const router = express.Router({ mergeParams: true });
const Task = require('../../models/Task');
const Project = require('../../models/Project');
const { protect } = require('../../middleware/authMiddleware');

// All routes protected
router.use(protect);

// Helper: check project ownership
const verifyProject = async (projectId, userId) => {
  const project = await Project.findById(projectId);
  if (!project) return { error: 'Project not found' };
  if (project.user.toString() !== userId.toString())
    return { error: 'Forbidden' };
  return { project };
};

// Create Task
router.post('/', async (req, res) => {
  const { project, error } = await verifyProject(req.params.projectId, req.user._id);
  if (error) return res.status(error === 'Forbidden' ? 403 : 404).json({ message: error });

  try {
    const task = await Task.create({
      title: req.body.title,
      completed: req.body.completed || false,
      project: project._id,
      user: req.user._id
    });
    res.status(201).json(task);
  } catch {
    res.status(500).json({ message: 'Error creating task' });
  }
});

// Get all tasks for a project
router.get('/', async (req, res) => {
  const { error } = await verifyProject(req.params.projectId, req.user._id);
  if (error) return res.status(error === 'Forbidden' ? 403 : 404).json({ message: error });

  const tasks = await Task.find({ project: req.params.projectId });
  res.json(tasks);
});

// Update task
router.put('/:taskId', async (req, res) => {
  const task = await Task.findById(req.params.taskId);
  if (!task) return res.status(404).json({ message: 'Task not found' });

  if (task.user.toString() !== req.user._id.toString())
    return res.status(403).json({ message: 'Not your task' });

  task.title = req.body.title ?? task.title;
  task.completed = req.body.completed ?? task.completed;

  const updated = await task.save();
  res.json(updated);
});

// Delete task
router.delete('/:taskId', async (req, res) => {
  const task = await Task.findById(req.params.taskId);
  if (!task) return res.status(404).json({ message: 'Task not found' });

  if (task.user.toString() !== req.user._id.toString())
    return res.status(403).json({ message: 'Not your task' });

  await task.deleteOne();
  res.json({ message: 'Task deleted' });
});

module.exports = router;
