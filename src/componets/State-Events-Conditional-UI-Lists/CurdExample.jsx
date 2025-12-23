// Week3_State_CRUD_OneFile.jsx
// One-file React component that contains:
// - Counter App
// - Show/Hide Password
// - Render Product List
// - Toggle Theme (light/dark)
// - Full Basic CRUD (add, delete, edit) stored in local state
//
// How to use:
// 1. Create a React project (Vite or Create React App).
// 2. If you use Tailwind, the classes will render as-is. If you don't use Tailwind, either add Tailwind or replace the classes with your own CSS.
// 3. Save this file as `App.jsx` and import it in `main.jsx`/`index.js`.
// 4. Run `npm run dev` (Vite) or `npm start` (CRA).

import React, { useState } from "react";

export default function CurdExample() {
  // THEME (light/dark)
  const [theme, setTheme] = useState("light");
  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  // COUNTER
  const [count, setCount] = useState(0);

  // SHOW/HIDE PASSWORD
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");




  // PRODUCT LIST (static) - demonstration of rendering lists + keys
  const initialProducts = [
    { id: 1, title: "Laptop" },
    { id: 2, title: "Headphones" },
    { id: 3, title: "Keyboard" }
  ];
  const [products] = useState(initialProducts);




  // CRUD (items stored in state)
  const [items, setItems] = useState([
    { id: 101, title: "Learn React" },
    { id: 102, title: "Build Project" }
  ]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);




  // Add or Update item
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return; // don't add empty

    if (editId === null) {
      // ADD
      const newItem = { id: Date.now(), title: text.trim() };
      setItems((prev) => [newItem, ...prev]);
      setText("");
    } else {
      // UPDATE
      setItems((prev) =>
        prev.map((it) => (it.id === editId ? { ...it, title: text.trim() } : it))
      );
      setEditId(null);
      setText("");
    }
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setText(item.title);
  };

  const handleDelete = (id) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
    // if currently editing that item, cancel edit
    if (editId === id) {
      setEditId(null);
      setText("");
    }
  };

  const cancelEdit = () => {
    setEditId(null);
    setText("");
  };


  
  // Simple UI helper classes (Tailwind-ish). If you don't use Tailwind, these classes won't show styling.
  const wrapperClass = theme === "light" ? "bg-white text-gray-900" : "bg-gray-900 text-gray-100";

  return (
    <div className={`${wrapperClass} p-6 transition-colors duration-300`}>
      <div className="w-200 mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold overflow-y-hidden">WEEK 3 — State & Events & Lists (All-in-One)</h1>
          <div>
            <button
              onClick={toggleTheme}
              className="px-10 py-1 rounded border focus:outline-none"
            >
              Toggle: {theme}
            </button>
          </div>
        </header>

        {/* --- COUNTER --- */}
        <section className="mb-6 p-4 rounded shadow">
          <h2 className="font-semibold mb-2">Counter</h2>
          <div className="flex items-center gap-3">
            <button onClick={() => setCount((c) => c - 1)} className="px-3 py-1 rounded border">-</button>
            <div className="text-lg font-medium">{count}</div>
            <button onClick={() => setCount((c) => c + 1)} className="px-3 py-1 rounded border">+</button>
            <button onClick={() => setCount(0)} className="ml-3 px-2 py-1 rounded border">Reset</button>
          </div>
        </section>

        {/* --- SHOW/HIDE PASSWORD --- */}
        <section className="mb-6 p-4 rounded shadow">
          <h2 className="font-semibold mb-2">Show / Hide Password</h2>
          <div className="flex flex-col gap-2 max-w-md">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="px-3 py-2 rounded border"
            />
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={(e) => setShowPassword(e.target.checked)}
              />
              <span>Show password</span>
            </label>
            <div className="text-sm">Current value: <code>{password}</code></div>
          </div>
        </section>

        {/* --- PRODUCTS LIST (read-only example) --- */}
        <section className="mb-6 p-4 rounded shadow">
          <h2 className="font-semibold mb-2">Products (List + Keys)</h2>
          <ul className="space-y-2">
            {products.map((p) => (
              <li key={p.id} className="flex items-center justify-between p-2 border rounded">
                <span>{p.title}</span>
                <span className="text-sm text-gray-500">ID: {p.id}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* --- CRUD MINI APP --- */}
        <section className="mb-6 p-4 rounded shadow">
          <h2 className="font-semibold mb-2">Mini CRUD (state-only)</h2>

          <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Item title..."
              className="flex-1 px-3 py-2 rounded border"
            />
            <button type="submit" className="px-4 py-2 rounded border">
              {editId === null ? "Add" : "Update"}
            </button>
            {editId !== null && (
              <button type="button" onClick={cancelEdit} className="px-3 py-2 rounded border">
                Cancel
              </button>
            )}
          </form>

          <div className="space-y-2">
            {items.length === 0 ? (
              <div className="text-sm text-gray-500">No items yet. Add one above.</div>
            ) : (
              items.map((it) => (
                <div key={it.id} className="flex items-center justify-between p-2 border rounded">
                  <div>
                    <div className="font-medium">{it.title}</div>
                    <div className="text-xs text-gray-500">ID: {it.id}</div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleEdit(it)} className="px-3 py-1 rounded border">Edit</button>
                    <button onClick={() => handleDelete(it.id)} className="px-3 py-1 rounded border">Delete</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* --- Helpful Notes / Short Explanation --- */}
        <section className="p-4 rounded shadow text-sm">
          <h3 className="font-semibold mb-2">Quick Explanation (step-by-step)</h3>
          <ol className="list-decimal list-inside space-y-1">
            <li><strong>Theme:</strong> toggling a state string and using it to change wrapper classes.</li>
            <li><strong>Counter:</strong> useState to store number; setCount with updater functions.</li>
            <li><strong>Show/Hide Password:</strong> switch input type using boolean state.</li>
            <li><strong>Lists:</strong> render arrays with <code>map()</code> and use a stable <code>key</code> (id).</li>
            <li><strong>CRUD:</strong> items stored in state array; add by prepending a new object; delete by filter; edit by setting editId + updating map.</li>
          </ol>
        </section>

      </div>
    </div>
  );
}
