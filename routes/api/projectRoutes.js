const express = require('express');
const router = express.Router();
const Project = require('../../models/Project');
const { protect } = require('../../middleware/authMiddleware');

// All routes protected
router.use(protect);

// Create project
router.post('/', async (req, res) => {
  try {
    const project = await Project.create({
      name: req.body.name,
      description: req.body.description,
      user: req.user._id
    });
    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ message: 'Error creating project' });
  }
});

// Get all projects for logged-in user
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find({ user: req.user._id });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching projects' });
  }
});

// Ownership helper
const findOwnedProject = async (id, userId) => {
  const project = await Project.findById(id);
  if (!project) return { error: 'Project not found' };
  if (project.user.toString() !== userId.toString())
    return { error: 'Forbidden' };
  return { project };
};

// Get single project
router.get('/:id', async (req, res) => {
  const { project, error } = await findOwnedProject(req.params.id, req.user._id);
  if (error === 'Project not found') return res.status(404).json({ message: error });
  if (error === 'Forbidden') return res.status(403).json({ message: 'Not your project' });
  res.json(project);
});

// Update project
router.put('/:id', async (req, res) => {
  const { project, error } = await findOwnedProject(req.params.id, req.user._id);
  if (error === 'Project not found') return res.status(404).json({ message: error });
  if (error === 'Forbidden') return res.status(403).json({ message: 'Not your project' });

  project.name = req.body.name ?? project.name;
  project.description = req.body.description ?? project.description;

  const updated = await project.save();
  res.json(updated);
});

// Delete project
router.delete('/:id', async (req, res) => {
  const { project, error } = await findOwnedProject(req.params.id, req.user._id);
  if (error === 'Project not found') return res.status(404).json({ message: error });
  if (error === 'Forbidden') return res.status(403).json({ message: 'Not your project' });

  await project.deleteOne();
  res.json({ message: 'Project deleted' });
});

module.exports = router;
