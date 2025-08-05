import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Form, Button, ListGroup, Badge } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await axios.get('http://localhost:5000/tasks');
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!task.trim()) return;
    await axios.post('http://localhost:5000/tasks', { description: task });
    setTask('');
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/tasks/${id}`);
    fetchTasks();
  };

  const getBadge = (priority) => {
    switch (priority) {
      case 'High': return 'danger';
      case 'Medium': return 'warning';
      case 'Low': return 'success';
      default: return 'secondary';
    }
  };

  return (
    <Container className="mt-4">
      <h2>🧠 AI To-Do Prioritizer</h2>
      <Form.Group className="d-flex mt-3">
        <Form.Control
          type="text"
          placeholder="Enter your task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <Button variant="primary" onClick={addTask} className="ms-2">Add</Button>
      </Form.Group>

      <ListGroup className="mt-4">
        {tasks.map(({ _id, description, priority }) => (
          <ListGroup.Item key={_id} className="d-flex justify-content-between align-items-center">
            {description}
            <div>
              <Badge bg={getBadge(priority)}>{priority}</Badge>{' '}
              <Button variant="outline-danger" size="sm" onClick={() => deleteTask(_id)}>X</Button>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </Container>
  );
}

export default App;
