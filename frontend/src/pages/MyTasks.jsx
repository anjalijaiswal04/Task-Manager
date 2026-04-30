import { useEffect, useState } from "react";
import { taskAPI } from "../services/api";

function MyTasks({ user }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await taskAPI.getUserTasks();
      setTasks(response.data);
    } catch (err) {
      console.error("Failed to fetch tasks", err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const response = await taskAPI.updateStatus(taskId, { status: newStatus });
      setTasks(tasks.map(t => t._id === taskId ? response.data.task : t));
    } catch (err) {
      console.error("Failed to update task", err);
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.status === "done";
    if (filter === "pending") return ["todo", "inprogress"].includes(task.status);
    if (filter === "overdue") return new Date(task.deadline) < new Date() && task.status !== "done";
    return true;
  });

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">My Tasks</h1>

      <div className="flex gap-2 mb-6">
        {["all", "pending", "completed", "overdue"].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg font-medium ${
              filter === f
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : filteredTasks.length === 0 ? (
        <p className="text-gray-500">No tasks found</p>
      ) : (
        <div className="space-y-4">
          {filteredTasks.map(task => (
            <div key={task._id} className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-800">{task.title}</h2>
                  <p className="text-gray-600 mb-2">{task.description}</p>
                  <div className="flex gap-4 text-sm text-gray-500">
                    <span>Project: {task.project?.name}</span>
                    <span>Due: {task.deadline ? new Date(task.deadline).toLocaleDateString() : "No date"}</span>
                  </div>
                </div>
                <select
                  value={task.status}
                  onChange={(e) => handleStatusChange(task._id, e.target.value)}
                  className={`px-3 py-2 rounded-lg font-medium border-0 cursor-pointer ${
                    task.status === "done"
                      ? "bg-green-100 text-green-800"
                      : task.status === "inprogress"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  <option value="todo">Todo</option>
                  <option value="inprogress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
              <div className={`px-3 py-1 rounded text-sm font-medium inline-block ${
                task.priority === "high"
                  ? "bg-red-100 text-red-800"
                  : task.priority === "medium"
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-green-100 text-green-800"
              }`}>
                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} Priority
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyTasks;
