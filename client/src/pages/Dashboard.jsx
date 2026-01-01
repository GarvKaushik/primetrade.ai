import { useEffect, useState } from "react";
import api from "../api";

export default function Dashboard() {
  const [tasks, setTasks] = useState("");
  const [list, setList] = useState([]);

  const loadTasks = async () => {
    const res = await api.get("/tasks");
    setList(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const addTask = async () => {
    if (!tasks) return;
    await api.post("/tasks", { title: tasks });
    setTasks("");
    loadTasks();
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    loadTasks();
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-semibold text-gray-800">Dashboard</h2>
        <button
          onClick={logout}
          className="px-4 py-2 rounded-md bg-red-500 text-white hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      <div className="bg-white shadow-md rounded-lg p-6 mb-6 max-w-xl">
        <h3 className="text-lg font-medium text-gray-700 mb-4">Add New Task</h3>

        <div className="flex gap-3">
          <input
            value={tasks}
            onChange={(e) => setTasks(e.target.value)}
            placeholder="Enter task title"
            className="flex-1 border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            onClick={addTask}
            className="px-5 py-2 bg-indigo-500 text-white rounded-md hover:bg-indigo-600 transition"
          >
            Add
          </button>
        </div>
      </div>

      <div className="bg-white shadow-md rounded-lg p-6 max-w-xl">
        <h3 className="text-lg font-medium text-gray-700 mb-4">Your Tasks</h3>

        {list.length === 0 ? (
          <p className="text-gray-500 text-sm">
            No tasks yet. Add one above 👆
          </p>
        ) : (
          <ul className="space-y-3">
            {list.map((t) => (
              <li
                key={t._id}
                className="flex justify-between items-center bg-gray-100 px-4 py-2 rounded-md"
              >
                <span className="text-gray-700">{t.title}</span>
                <button
                  onClick={() => deleteTask(t._id)}
                  className="text-sm text-red-500 hover:text-red-700"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
