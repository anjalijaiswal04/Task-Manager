import { useEffect, useState } from "react";
import { taskAPI } from "../services/api";
import { useToast } from "../hooks/useToast";
import { ToastContainer } from "../components/Toast";

function MyTasks({ user }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const { toasts, success, error } = useToast();

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await taskAPI.getUserTasks();
      setTasks(response.data);
      if (response.data.length === 0) {
        // This is okay - user just has no tasks assigned yet
      }
    } catch (err) {
      error("Failed to fetch tasks");
      console.error("Failed to fetch tasks", err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const response = await taskAPI.updateStatus(taskId, { status: newStatus });
      setTasks(tasks.map(t => t._id === taskId ? response.data.task : t));
      success("Task status updated");
    } catch (err) {
      error(err.response?.data?.message || "Failed to update task");
      console.error("Failed to update task", err);
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.status === "done";
    if (filter === "pending") return ["todo", "inprogress"].includes(task.status);
    if (filter === "overdue") return task.deadline && new Date(task.deadline) < new Date() && task.status !== "done";
    return true;
  });

  const filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.status === "done";
    if (filter === "pending") return ["todo", "inprogress"].includes(task.status);
    if (filter === "overdue") return new Date(task.deadline) < new Date() && task.status !== "done";
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">My Tasks</h1>
          <p className="text-gray-600">Tasks assigned to you across all projects</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {["all", "pending", "completed", "overdue"].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === f
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-white text-gray-800 hover:bg-gray-50 border border-gray-200"
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Tasks List */}
        {loading ? (
          <div className="bg-white p-12 rounded-lg text-center">
            <p className="text-gray-500 text-lg">Loading your tasks...</p>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="bg-white p-12 rounded-lg text-center border border-gray-200">
            <p className="text-gray-500 text-lg mb-2">
              {tasks.length === 0
                ? "No tasks assigned to you yet"
                : `No ${filter === "all" ? "" : filter} tasks`}
            </p>
            {tasks.length === 0 && (
              <p className="text-gray-400 text-sm">
                Tasks will appear here when team members assign them to you
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTasks.map(task => {
              const isOverdue = task.deadline && new Date(task.deadline) < new Date() && task.status !== "done";
              return (
                <div
                  key={task._id}
                  className={`bg-white p-6 rounded-lg border-l-4 shadow-sm ${
                    isOverdue
                      ? "border-l-red-500"
                      : task.status === "done"
                      ? "border-l-green-500"
                      : task.status === "inprogress"
                      ? "border-l-blue-500"
                      : "border-l-gray-300"
                  }`}
                >
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <div className="flex-1">
                      <h2 className="text-xl font-bold text-gray-800 mb-1">{task.title}</h2>
                      {task.description && (
                        <p className="text-gray-600 text-sm mb-3">{task.description}</p>
                      )}
                      <div className="flex gap-4 text-sm text-gray-500 flex-wrap">
                        {task.project?.name && (
                          <span>📁 Project: <strong>{task.project.name}</strong></span>
                        )}
                        {task.deadline && (
                          <span>📅 Due: <strong>{new Date(task.deadline).toLocaleDateString()}</strong></span>
                        )}
                        {isOverdue && (
                          <span className="text-red-600 font-medium">⚠️ Overdue</span>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 items-end">
                      <div className={`px-3 py-1 rounded text-sm font-medium ${
                        task.priority === "high"
                          ? "bg-red-100 text-red-800"
                          : task.priority === "medium"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-green-100 text-green-800"
                      }`}>
                        {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                      </div>
                      <select
                        value={task.status}
                        onChange={(e) => handleStatusChange(task._id, e.target.value)}
                        className={`px-3 py-2 rounded-lg font-medium border-0 cursor-pointer text-sm ${
                          task.status === "done"
                            ? "bg-green-100 text-green-800"
                            : task.status === "inprogress"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        <option value="todo">To Do</option>
                        <option value="inprogress">In Progress</option>
                        <option value="done">Done</option>
                      </select>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <ToastContainer toasts={toasts} />
    </div>
  );
}
}

export default MyTasks;
