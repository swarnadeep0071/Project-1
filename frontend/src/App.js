import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [items, setItems] = useState([]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    const res = await axios.get("http://127.0.0.1:5000/items");
    setItems(res.data);
  };

  const addItem = async () => {
    if (!text.trim()) return;
    if (editId) {
      await axios.put(`http://127.0.0.1:5000/items/${editId}`, { text });
      setEditId(null);
    } else {
      await axios.post("http://127.0.0.1:5000/items", { text });
    }
    setText("");
    fetchItems();
  };

  const editItem = (item) => {
    setText(item.text);
    setEditId(item.id);
  };

  const deleteItem = async (id) => {
    await axios.delete(`http://127.0.0.1:5000/items/${id}`);
    fetchItems();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>React + Python CRUD App</h2>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text"
      />
      <button onClick={addItem}>{editId ? "Update" : "Add"}</button>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.text}{" "}
            <button onClick={() => editItem(item)}>Edit</button>
            <button onClick={() => deleteItem(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
