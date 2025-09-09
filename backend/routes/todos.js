const express = require('express');
const { pool } = require('../db');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all todos for logged-in user
router.get('/', auth, async (req, res) => {
  try {
    const [todos] = await pool.query('SELECT * FROM todos WHERE user_id = ?', [req.user.id]);
    res.json(todos);
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
});

// Add a new todo
router.post('/', auth, async (req, res) => {
  const { title, status } = req.body;
  
  try {
    const [result] = await pool.query(
      'INSERT INTO todos (user_id, title, status) VALUES (?, ?, ?)',
      [req.user.id, title, status || 'pending']
    );
    
    const [newTodo] = await pool.query('SELECT * FROM todos WHERE id = ?', [result.insertId]);
    res.status(201).json(newTodo[0]);
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
});

// Update a todo
router.put('/:id', auth, async (req, res) => {
  const { status } = req.body;
  const todoId = req.params.id;
  
  try {
    // Verify todo belongs to user
    const [todos] = await pool.query('SELECT * FROM todos WHERE id = ? AND user_id = ?', [todoId, req.user.id]);
    
    if (todos.length === 0) {
      return res.status(404).json({ message: 'Todo not found' });
    }
    
    await pool.query(
      'UPDATE todos SET status = ? WHERE id = ?',
      [status, todoId]
    );
    
    const [updatedTodo] = await pool.query('SELECT * FROM todos WHERE id = ?', [todoId]);
    res.json(updatedTodo[0]);
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
});

// Delete a todo
router.delete('/:id', auth, async (req, res) => {
  const todoId = req.params.id;
  
  try {
    // Verify todo belongs to user
    const [todos] = await pool.query('SELECT * FROM todos WHERE id = ? AND user_id = ?', [todoId, req.user.id]);
    
    if (todos.length === 0) {
      return res.status(404).json({ message: 'Todo not found' });
    }
    
    await pool.query('DELETE FROM todos WHERE id = ?', [todoId]);
    res.json({ message: 'Todo removed' });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
});

module.exports = router;