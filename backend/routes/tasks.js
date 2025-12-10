const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// CREATE Task
router.post('/', async (req, res) => {
  try {
    const { title, description, dueDate } = req.body;
    if (!title) return res.status(400).json({ msg: "Title is required" });

    const task = new Task({
      title,
      description: description || "",
      dueDate: dueDate ? new Date(dueDate) : null
    });

    await task.save();
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// READ All Tasks with Search
router.get('/', async (req, res) => {
  try {
    const search = req.query.search || "";
    const tasks = await Task.find({ title: { $regex: search, $options: "i" } });
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// UPDATE Task
router.put('/:id', async (req, res) => {
  try {
    const { title, description, dueDate } = req.body;
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ msg: 'Task not found' });

    task.title = title ?? task.title;
    task.description = description ?? task.description;
    task.dueDate = dueDate ? new Date(dueDate) : task.dueDate;

    await task.save();
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// DELETE Task
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ msg: 'Task not found' });

    await Task.findByIdAndDelete(req.params.id); // safer delete
    res.json({ msg: 'Task deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

module.exports = router;
