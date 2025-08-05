const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/ai-todo', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Mongoose Schema
const TaskSchema = new mongoose.Schema({
  description: String,
  priority: String,
});

const Task = mongoose.model('Task', TaskSchema);

// Priority Scoring Function
function assignPriority(desc) {
  const text = desc.toLowerCase();
  if (/urgent|asap|immediately|today/.test(text)) return 'High';
  if (/soon|important|priority/.test(text)) return 'Medium';
  return 'Low';
}

// Routes
app.get('/tasks', async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

app.post('/tasks', async (req, res) => {
  const { description } = req.body;
  const priority = assignPriority(description);
  const task = new Task({ description, priority });
  await task.save();
  res.json(task);
});

app.delete('/tasks/:id', async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
