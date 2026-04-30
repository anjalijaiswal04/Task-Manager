import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { projectAPI } from '../services/api';
import { useToast } from '../hooks/useToast';
import { ToastContainer } from '../components/Toast';

function Projects({ user }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newProject, setNewProject] = useState({ name: '', description: '' });
  const navigate = useNavigate();
  const { toasts, success, error } = useToast();

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await projectAPI.getAll();
      setProjects(response.data);
    } catch (err) {
      error('Failed to load projects');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!newProject.name.trim()) {
      error('Project name is required');
      return;
    }

    try {
      const response = await projectAPI.create(newProject);
      setProjects([...projects, response.data.project]);
      setNewProject({ name: '', description: '' });
      setShowModal(false);
      setEditingId(null);
      success('Project created successfully');
    } catch (err) {
      error(err.response?.data?.message || 'Failed to create project');
    }
  };

  const handleEditProject = (project) => {
    setEditingId(project._id);
    setNewProject({ name: project.name, description: project.description });
    setShowModal(true);
  };

  const handleUpdateProject = async (e) => {
    e.preventDefault();
    if (!newProject.name.trim()) {
      error('Project name is required');
      return;
    }

    try {
      const response = await projectAPI.update(editingId, newProject);
      setProjects(projects.map(p => p._id === editingId ? response.data.project : p));
      setNewProject({ name: '', description: '' });
      setShowModal(false);
      setEditingId(null);
      success('Project updated successfully');
    } catch (err) {
      error(err.response?.data?.message || 'Failed to update project');
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
      return;
    }

    try {
      await projectAPI.delete(projectId);
      setProjects(projects.filter(p => p._id !== projectId));
      success('Project deleted successfully');
    } catch (err) {
      error(err.response?.data?.message || 'Failed to delete project');
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setNewProject({ name: '', description: '' });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="container mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">Projects</h1>
            <p className="text-gray-600 mt-1">
              {user?.role === 'admin' ? 'Manage your projects' : 'View assigned projects'}
            </p>
          </div>
          {user?.role === 'admin' && (
            <button
              onClick={() => {
                setEditingId(null);
                setNewProject({ name: '', description: '' });
                setShowModal(true);
              }}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium"
            >
              + Create Project
            </button>
          )}
        </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl">
            <h2 className="text-2xl font-bold mb-4">
              {editingId ? 'Edit Project' : 'Create New Project'}
            </h2>
            <form onSubmit={editingId ? handleUpdateProject : handleCreateProject} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Project Name*</label>
                <input
                  type="text"
                  placeholder="e.g., Website Redesign"
                  value={newProject.name}
                  onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  placeholder="Describe your project..."
                  value={newProject.description}
                  onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  rows="3"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-medium"
                >
                  {editingId ? 'Update Project' : 'Create Project'}
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 bg-gray-300 text-gray-800 py-2 rounded-lg hover:bg-gray-400 font-medium"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Projects Grid */}
      {loading ? (
        <div className="bg-white p-12 rounded-lg text-center">
          <p className="text-gray-500 text-lg">Loading projects...</p>
        </div>
      ) : projects.length === 0 ? (
        <div className="bg-white p-12 rounded-lg text-center border border-gray-200">
          <p className="text-gray-500 text-lg mb-4">
            {user?.role === 'admin' ? 'No projects yet' : 'No projects assigned to you'}
          </p>
          {user?.role === 'admin' && (
            <button
              onClick={() => setShowModal(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Create your first project
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(project => {
            const isProjectAdmin = String(project.admin._id) === String(user?.id);
            return (
              <div
                key={project._id}
                className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800">{project.name}</h3>
                    <p className="text-gray-600 text-sm mt-1">{project.description || 'No description'}</p>
                  </div>
                  {isProjectAdmin && (
                    <div className="flex gap-2 ml-2">
                      <button
                        onClick={() => handleEditProject(project)}
                        className="text-blue-600 hover:text-blue-800 p-2 hover:bg-blue-50 rounded transition"
                        title="Edit project"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDeleteProject(project._id)}
                        className="text-red-600 hover:text-red-800 p-2 hover:bg-red-50 rounded transition"
                        title="Delete project"
                      >
                        🗑️
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center text-sm text-gray-500 mb-4 pt-4 border-t">
                  <span>👥 {project.members.length} members</span>
                  {isProjectAdmin && (
                    <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs font-medium">
                      👑 Admin
                    </span>
                  )}
                </div>

                <button
                  onClick={() => navigate(`/project/${project._id}`)}
                  className="w-full bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 font-medium transition"
                >
                  View Details →
                </button>
              </div>
            );
          })}
        </div>
      )}

      <ToastContainer toasts={toasts} />
      </div>
    </div>
  );
}

export default Projects;
