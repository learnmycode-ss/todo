import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import TodoItem from './TodoItem';

const TodoDashboard = () => {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const { token, logout } = useAuth();
  const [isLoading, setIsLoading] = useState(true);

  const fetchTodos = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/todos', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTodos(res.data);
    } catch (error) {
      console.error('Failed to fetch todos:', error);
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const addTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    
    // Optimistic UI update
    const tempId = Date.now();
    const tempTodo = { id: tempId, title: newTodo, status: 'pending' };
    setTodos([...todos, tempTodo]);
    setNewTodo('');
    
    try {
      const res = await axios.post(
        'http://localhost:5000/todos',
        { title: newTodo },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      // Replace temp todo with real one
      setTodos(todos.filter(todo => todo.id !== tempId).concat(res.data));
    } catch (error) {
      // Revert on error
      setTodos(todos.filter(todo => todo.id !== tempId));
      console.error('Failed to add todo:', error);
    }
  };

  const updateTodo = async (id, status) => {
    const originalTodos = [...todos];
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, status } : todo
    ));
    
    try {
      await axios.put(
        `http://localhost:5000/todos/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (error) {
      // Revert on error
      setTodos(originalTodos);
      console.error('Failed to update todo:', error);
    }
  };

  const deleteTodo = async (id) => {
    const originalTodos = [...todos];
    setTodos(todos.filter(todo => todo.id !== id));
    
    try {
      await axios.delete(
        `http://localhost:5000/todos/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (error) {
      // Revert on error
      setTodos(originalTodos);
      console.error('Failed to delete todo:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 flex flex-col items-center py-8 px-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">My Tasks</h1>
              <p className="text-indigo-200 mt-1">Stay organized and productive</p>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-all duration-300 transform hover:scale-105"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
              </svg>
              Logout
            </button>
          </div>
        </div>
        
        {/* Add Todo Form */}
        <div className="p-6 border-b border-gray-100">
          <form onSubmit={addTodo} className="flex gap-2">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="What needs to be done?"
              className="flex-1 px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-xl hover:opacity-90 transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Add
            </button>
          </form>
        </div>
        
        {/* Todo List */}
        <div className="p-6">
          {isLoading ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
            </div>
          ) : todos.length === 0 ? (
            <div className="text-center py-12">
              <div className="mx-auto w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No tasks yet</h3>
              <p className="text-gray-500">Add a new task to get started with your productivity journey!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {todos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onUpdate={updateTodo}
                  onDelete={deleteTodo}
                />
              ))}
            </div>
          )}
        </div>
        
        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 text-center text-gray-500 text-sm">
          {todos.length > 0 && (
            <p>
              {todos.filter(t => t.status === 'completed').length} of {todos.length} tasks completed
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoDashboard;