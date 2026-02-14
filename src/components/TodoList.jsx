import React, { useState } from 'react';

function TodoList({ initialTasks = [] }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState({ name: '', priority: 'Moyenne' });
  const [searchTerm, setSearchTerm] = useState('');

  const priorities = ['Haute', 'Moyenne', 'Basse'];

  const addTask = (e) => {
    e.preventDefault();
    if (newTask.name.trim()) {
      setTasks([
        ...tasks,
        {
          id: Date.now(),
          name: newTask.name,
          priority: newTask.priority,
          completed: false
        }
      ]);
      setNewTask({ name: '', priority: 'Moyenne' });
    }
  };

  const toggleTask = (taskId) => {
    setTasks(tasks.map(task =>
      task.id === taskId 
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const filteredTasks = tasks.filter(task =>
    task.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;

  return (
    <div style={styles.todoList}>
      <h2>Todo List avec Priorités</h2>
      
      <div style={styles.stats}>
        <p>Total: {totalTasks} | Terminées: {completedTasks}</p>
      </div>

      <form onSubmit={addTask} style={styles.form}>
        <input
          type="text"
          value={newTask.name}
          onChange={(e) => setNewTask({ ...newTask, name: e.target.value })}
          placeholder="Nouvelle tâche..."
        />
        <select
          value={newTask.priority}
          onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
        >
          {priorities.map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        <button type="submit">Ajouter</button>
      </form>

      <input
        type="text"
        placeholder="Rechercher une tâche..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={styles.search}
      />

      <ul style={styles.taskList}>
        {filteredTasks.map(task => (
          <li key={task.id} style={{
            ...styles.task,
            backgroundColor: task.completed ? '#e8f5e8' : 'white',
            borderLeft: `4px solid ${
              task.priority === 'Haute' ? '#ff4444' :
              task.priority === 'Moyenne' ? '#ffbb33' : '#00C851'
            }`
          }}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />
            <span style={{
              textDecoration: task.completed ? 'line-through' : 'none',
              flex: 1
            }}>
              {task.name}
            </span>
            <span style={styles.priority}>{task.priority}</span>
            <button onClick={() => deleteTask(task.id)}>🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  todoList: {
    border: '1px solid #ccc',
    padding: '20px',
    margin: '10px',
    borderRadius: '5px'
  },
  stats: {
    backgroundColor: '#f5f5f5',
    padding: '10px',
    borderRadius: '5px',
    marginBottom: '20px'
  },
  form: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px'
  },
  search: {
    width: '100%',
    padding: '8px',
    marginBottom: '20px',
    border: '1px solid #ccc',
    borderRadius: '4px'
  },
  taskList: {
    listStyle: 'none',
    padding: 0
  },
  task: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '10px',
    margin: '5px 0',
    border: '1px solid #ddd',
    borderRadius: '4px'
  },
  priority: {
    padding: '2px 8px',
    borderRadius: '3px',
    fontSize: '12px',
    fontWeight: 'bold'
  }
};

export default TodoList;