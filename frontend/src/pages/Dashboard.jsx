import React, { useEffect, useState } from "react";
import API from "../api";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTasks = async (q = "") => {
    try {
      setLoading(true);
      const res = await API.get("/tasks" + (q ? `?search=${q}` : ""));
      setTasks(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

 const createTask = async (data) => {
  try {
    const payload = { ...data };
    if (!payload.assignedTo) payload.assignedTo = null;
    const res = await API.post("/tasks", payload);
    setTasks((prev) => [res.data, ...prev]);
  } catch (err) {
    console.error("Create error:", err);
  }
};


  const updateTask = async (data) => {
    try {
      const res = await API.put(`/tasks/${editing._id}`, data);
      setTasks((prev) =>
        prev.map((t) => (t._id === res.data._id ? res.data : t))
      );
      setEditing(null);
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  const deleteTask = async (id) => {
  if (!window.confirm("Delete this task?")) return; // use window.confirm for safety
  try {
    const res = await API.delete(`/tasks/${id}`);
    console.log(res.data); // debug
    setTasks((prev) => prev.filter((t) => t._id !== id)); // update state
  } catch (err) {
    console.error("Delete error:", err);
  }
};


  const onSearch = (e) => {
    e.preventDefault();
    fetchTasks(search);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div>
        <h2 className="text-xl mb-2">{editing ? "Edit Task" : "New Task"}</h2>

        <TaskForm
          initial={editing}
          onSubmit={editing ? updateTask : createTask}
        />

        <form onSubmit={onSearch} className="mt-4 flex gap-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks"
            className="flex-1 p-2 border rounded"
          />
          <button className="px-3 py-2 bg-blue-600 text-white rounded">
            Search
          </button>
        </form>
      </div>

      <div className="md:col-span-2">
        <h2 className="text-xl mb-2">Tasks</h2>

        {loading ? (
          <div>Loading...</div>
        ) : (
          <TaskList
            tasks={tasks}
            onEdit={(t) => setEditing(t)}
            onDelete={deleteTask}
          />
        )}
      </div>
    </div>
  );
}
