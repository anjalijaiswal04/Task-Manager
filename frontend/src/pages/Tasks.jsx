import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import API from '../services/api';

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchUserTasks();
  }, []);

  const fetchUserTasks = async () => {
    try {
      const response = await API.get('/tasks/user/tasks');
      setTasks(response.data);
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateTaskStatus = async (taskId, newStatus) => {
    try {
      const response = await API.put(`/tasks/${taskId}`, { status: newStatus });
      setTasks(tasks.map(t => t._id === taskId ? response.data : t));
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const getFilteredTasks = () => {
    if (filter === 'completed') return tasks.filter(t => t.status === 'done');
    if (filter === 'pending') return tasks.filter(t => t.status !== 'done');
    if (filter === 'overdue') {
      const now = new Date();
      return tasks.filter(t => t.deadline && new Date(t.deadline) < now && t.status !== 'done');
    }
    return tasks;
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Tasks</h1>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded font-medium ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded font-medium ${filter === 'pending' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              Pending
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-4 py-2 rounded font-medium ${filter === 'completed' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              Completed
            </button>
            <button
              onClick={() => setFilter('overdue')}
              className={`px-4 py-2 rounded font-medium ${filter === 'overdue' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
            >
              Overdue
            </button>
          </div>

          {loading ? (
            <p>Loading...</p>
          ) : filteredTasks.length === 0 ? (
            <p className="text-gray-600">No tasks</p>
          ) : (
            <div className="space-y-3">
              {filteredTasks.map(task => (
                <div key={task._id} className="p-4 border border-gray-200 rounded hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-lg">{task.title}</h3>
                      <p className="text-sm text-gray-600">{task.project?.name}</p>
                    </div>
                    <select
                      value={task.status}
                      onChange={(e) => handleUpdateTaskStatus(task._id, e.target.value)}
                      className={`px-3 py-1 rounded text-sm font-medium cursor-pointer ${
                        task.status === 'done' ? 'bg-green-100 text-green-800' :
                        task.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}
                    >
                      <option value="todo">Todo</option>
                      <option value="in_progress">In Progress</option>
                      <option value="done">Done</option>
                    </select>
                  </div>
                  {task.description && <p className="text-sm text-gray-600 mb-2">{task.description}</p>}
                  <div className="flex justify-between items-center text-xs text-gray-600">
                    <span className={`px-2 py-1 rounded ${
                      task.priority === 'high' ? 'bg-red-100' :
                      task.priority === 'medium' ? 'bg-yellow-100' :
                      'bg-blue-100'
                    }`}>
                      {task.priority} priority
                    </span>
                    {task.deadline && (
                      <span className={new Date(task.deadline) < new Date() && task.status !== 'done' ? 'text-red-600 font-medium' : ''}>
                        Due: {new Date(task.deadline).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
