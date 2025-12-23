import React, { useState } from "react";

export default function CurdExample() {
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
    } 
    
    else {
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

  

  return (
    <div className="p-6 transition-colors duration-300">
      <div className="w-200 mx-auto">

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
            <li><strong>Lists:</strong> render arrays with <code>map()</code> and use a stable <code>key</code> (id).</li>
            <li><strong>CRUD:</strong> items stored in state array; add by prepending a new object; delete by filter; edit by setting editId + updating map.</li>
          </ol>
        </section>

      </div>
    </div>
  );
}
