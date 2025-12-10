// import React, { useState, useEffect } from "react";

// export default function TaskForm({ onSubmit, initial = null }) {
//   const [form, setForm] = useState({
//     title: "",
//     description: "",
//     dueDate: ""
//   });

//   useEffect(() => {
//     if (initial) {
//       setForm({
//         title: initial.title || "",
//         description: initial.description || "",
//         dueDate: initial.dueDate
//           ? new Date(initial.dueDate).toISOString().slice(0, 10)
//           : ""
//       });
//     }
//   }, [initial]);

//   const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   return (
//     <form
//       onSubmit={(e) => {
//         e.preventDefault();
//         onSubmit(form);
//       }}
//       className="space-y-2 bg-white p-4 rounded shadow"
//     >
//       <input
//         name="title"
//         value={form.title}
//         onChange={handle}
//         placeholder="Title"
//         className="w-full p-2 border rounded"
//         required
//       />

//       <textarea
//         name="description"
//         value={form.description}
//         onChange={handle}
//         placeholder="Description"
//         className="w-full p-2 border rounded"
//       />

//       <input
//         name="dueDate"
//         value={form.dueDate}
//         onChange={handle}
//         type="date"
//         className="w-full p-2 border rounded"
//       />

//       <button className="px-3 py-1 bg-green-600 text-white rounded">
//         Save
//       </button>
//     </form>
//   );
// }




import React, { useState, useEffect } from "react";

export default function TaskForm({ onSubmit, initial = null }) {
  const emptyForm = { title: "", description: "", dueDate: "" };
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initial) {
      setForm({
        title: initial.title || "",
        description: initial.description || "",
        dueDate: initial.dueDate
          ? new Date(initial.dueDate).toISOString().slice(0, 10)
          : ""
      });
    } else {
      setForm(emptyForm); // reset if no initial
    }
  }, [initial]);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    if (!initial) setForm(emptyForm); // clear only for new tasks
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2 bg-white p-4 rounded shadow">
      <input
        name="title"
        value={form.title}
        onChange={handle}
        placeholder="Title"
        className="w-full p-2 border rounded"
        required
      />

      <textarea
        name="description"
        value={form.description}
        onChange={handle}
        placeholder="Description"
        className="w-full p-2 border rounded"
      />

      <input
        name="dueDate"
        value={form.dueDate}
        onChange={handle}
        type="date"
        className="w-full p-2 border rounded"
      />

      <button className="px-3 py-1 bg-green-600 text-white rounded">
        Save
      </button>
    </form>
  );
}
   