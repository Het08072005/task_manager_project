import React from "react";

export default function TaskList({ tasks, onEdit, onDelete }) {
  return (
    <div className="space-y-3">
      {tasks.length === 0 && <div className="p-4 bg-white rounded shadow">No tasks</div>}

      {tasks.map((task) => (
        <div
          key={task._id}
          className="bg-white p-4 rounded shadow flex justify-between items-start"
        >
          <div>
            <h3 className="font-bold">{task.title}</h3>
            <p className="text-sm">{task.description}</p>
            <p className="text-xs mt-1">
              Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "—"}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <button onClick={() => onEdit(task)} className="px-2 py-1 border rounded">
              Edit
            </button>
            <button onClick={() => onDelete(task._id)} className="px-2 py-1 bg-red-500 text-white rounded">
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
