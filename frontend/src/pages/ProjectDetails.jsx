import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { projectAPI, taskAPI } from '../services/api';
import { useToast } from '../hooks/useToast';
import { ToastContainer } from '../components/Toast';

function ProjectDetails({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showMemberModal, setShowMemberModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [newTask, setNewTask] = useState({ title: '', description: '', deadline: '', priority: 'medium', assignedTo: '' });
  const [memberEmail, setMemberEmail] = useState('');
  const { toasts, success, error } = useToast();

  useEffect(() => {
    fetchProjectData();
  }, [id]);

  const fetchProjectData = async () => {
    try {
      setLoading(true);
      const projectRes = await projectAPI.getById(id);
      setProject(projectRes.data);
      const tasksRes = await taskAPI.getProjectTasks(id);
      setTasks(tasksRes.data);
    } catch (err) {
      error('Failed to fetch project');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const isAdmin = project && (
    project.admin._id === user?.id ||
    String(project.admin._id) === String(user?.id) ||
    project.admin === user?.id
  );

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) {
      error('Task title is required');
      return;
    }

    try {
      const response = await taskAPI.create(id, newTask);
      setTasks([...tasks, response.data.task]);
      setNewTask({ title: '', description: '', deadline: '', priority: 'medium', assignedTo: '' });
      setShowTaskModal(false);
      success('Task created successfully');
    } catch (err) {
      error(err.response?.data?.message || 'Failed to create task');
      console.error(err);
    }
  };

  const handleUpdateTask = async (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) {
      error('Task title is required');
      return;
    }

    try {
      const response = await taskAPI.update(editingTask._id, newTask);
      setTasks(tasks.map(t => t._id === editingTask._id ? response.data.task : t));
      setNewTask({ title: '', description: '', deadline: '', priority: 'medium', assignedTo: '' });
      setShowTaskModal(false);
      setEditingTask(null);
      success('Task updated successfully');
    } catch (err) {
      error(err.response?.data?.message || 'Failed to update task');
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      await taskAPI.delete(taskId);
      setTasks(tasks.filter(t => t._id !== taskId));
      success('Task deleted successfully');
    } catch (err) {
      error(err.response?.data?.message || 'Failed to delete task');
    }
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    if (!memberEmail.trim()) {
      error('Email is required');
      return;
    }

    try {
      const response = await projectAPI.addMember(id, { email: memberEmail });
      setProject(response.data.project);
      setMemberEmail('');
      setShowMemberModal(false);
      success('Member added successfully');
    } catch (err) {
      error(err.response?.data?.message || 'Failed to add member');
      console.error(err);
    }
  };

  const openTaskModal = (task = null) => {
    if (task) {
      setEditingTask(task);
      setNewTask({
        title: task.title,
        description: task.description || '',
        deadline: task.deadline ? task.deadline.split('T')[0] : '',
        priority: task.priority,
        assignedTo: task.assignedTo?._id || ''
      });
    } else {
      setEditingTask(null);
      setNewTask({ title: '', description: '', deadline: '', priority: 'medium', assignedTo: '' });
    }
    setShowTaskModal(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100">
        <div className="p-6 text-center">
          <p className="text-gray-600">Loading project...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-100">
        <div className="p-6 text-center">
          <p className="text-red-600 font-medium">Project not found</p>
          <button
            onClick={() => navigate('/projects')}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="container mx-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-8 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-gray-800">{project.name}</h1>
            <p className="text-gray-600 mt-2">{project.description || 'No description'}</p>
          </div>
          {isAdmin && (
            <div className="flex flex-col gap-2 ml-4">
              <button
                onClick={() => openTaskModal()}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium whitespace-nowrap"
              >
                + Create Task
              </button>
              <button
                onClick={() => setShowMemberModal(true)}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium whitespace-nowrap"
              >
                + Add Member
              </button>
            </div>
          )}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Team Members */}
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Team Members ({project.members.length})</h2>
            <div className="space-y-3">
              {project.members.map(member => (
                <div key={member._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{member.name}</p>
                    <p className="text-xs text-gray-500">{member.email}</p>
                  </div>
                  {String(project.admin._id) === String(member._id) && (
                    <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded font-medium">Admin</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Tasks */}
          <div className="lg:col-span-2 bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Tasks ({tasks.length})</h2>
            {tasks.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500 mb-4">No tasks yet</p>
                {isAdmin && (
                  <button
                    onClick={() => openTaskModal()}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                  >
                    Create First Task
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {tasks.map(task => (
                  <div key={task._id} className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 transition">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800">{task.title}</h3>
                        {task.description && <p className="text-xs text-gray-500 mt-1">{task.description}</p>}
                      </div>
                      <div className="flex gap-1 ml-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium whitespace-nowrap ${
                          task.priority === 'high' ? 'bg-red-100 text-red-800' :
                          task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {task.priority}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-medium whitespace-nowrap ${
                          task.status === 'done' ? 'bg-green-100 text-green-800' :
                          task.status === 'inprogress' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {task.status === 'inprogress' ? 'In Progress' : task.status === 'done' ? 'Done' : 'To Do'}
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-xs text-gray-500 mb-3 pt-2 border-t">
                      <span>Due: {task.deadline ? new Date(task.deadline).toLocaleDateString() : 'No date'}</span>
                      <span>Assigned: {task.assignedTo?.name || 'Unassigned'}</span>
                    </div>
                    {isAdmin && (
                      <div className="flex gap-2 pt-2 border-t">
                        <button
                          onClick={() => openTaskModal(task)}
                          className="flex-1 text-sm bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1 rounded transition"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => handleDeleteTask(task._id)}
                          className="flex-1 text-sm bg-red-50 text-red-600 hover:bg-red-100 px-3 py-1 rounded transition"
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Task Modal */}
        {showTaskModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl">
              <h2 className="text-2xl font-bold mb-4">
                {editingTask ? 'Edit Task' : 'Create New Task'}
              </h2>
              <form onSubmit={editingTask ? handleUpdateTask : handleCreateTask} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Task Title*</label>
                  <input
                    type="text"
                    placeholder="e.g., Design homepage"
                    value={newTask.title}
                    onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    placeholder="Task description..."
                    value={newTask.description}
                    onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    rows="3"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Deadline</label>
                    <input
                      type="date"
                      value={newTask.deadline}
                      onChange={(e) => setNewTask({...newTask, deadline: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                    <select
                      value={newTask.priority}
                      onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Assign To</label>
                  <select
                    value={newTask.assignedTo}
                    onChange={(e) => setNewTask({...newTask, assignedTo: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  >
                    <option value="">-- Select team member --</option>
                    {project.members.map(member => (
                      <option key={member._id} value={member._id}>{member.name}</option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-2 pt-4 border-t">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-medium"
                  >
                    {editingTask ? 'Update Task' : 'Create Task'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowTaskModal(false);
                      setEditingTask(null);
                    }}
                    className="flex-1 bg-gray-300 text-gray-800 py-2 rounded-lg hover:bg-gray-400 font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Member Modal */}
        {showMemberModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl">
              <h2 className="text-2xl font-bold mb-4">Add Team Member</h2>
              <form onSubmit={handleAddMember} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Member Email*</label>
                  <input
                    type="email"
                    placeholder="member@example.com"
                    value={memberEmail}
                    onChange={(e) => setMemberEmail(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-2">User must have an account to be added</p>
                </div>
                <div className="flex gap-2 pt-4 border-t">
                  <button
                    type="submit"
                    className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 font-medium"
                  >
                    Add Member
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowMemberModal(false)}
                    className="flex-1 bg-gray-300 text-gray-800 py-2 rounded-lg hover:bg-gray-400 font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>

      <ToastContainer toasts={toasts} />
    </div>
  );
}

export default ProjectDetails;
