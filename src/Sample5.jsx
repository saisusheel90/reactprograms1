import React, { useState } from "react";

const productList = ["Laptop", "Mobile", "Headphones", "Keyboard"];

function Sample5() {
  const [item, setItem] = useState({
    name: "",
    selected: false,
  });

  const [items, setItems] = useState([]);

  // Handle item selection
  const handleChange = (e) => {
    setItem({ ...item, name: e.target.value });
  };

  // Add item
  const addItem = () => {
    if (!item.name) return;

    setItems([...items, item]);

    setItem({
      name: "",
      selected: false,
    });
  };

  // Toggle checkbox
  const toggleSelect = (index) => {
    const updated = [...items];
    updated[index].selected = !updated[index].selected;
    setItems(updated);
  };

  // Delete only if selected
  const deleteItem = (index) => {
    if (!items[index].selected) {
      alert("Please select the item first");
      return;
    }

    setItems(items.filter((_, i) => i !== index));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>🛒 Simple Cart</h2>

      {/* INPUT */}
      <select value={item.name} onChange={handleChange}>
        <option value="">Select Item</option>
        {productList.map((p, i) => (
          <option key={i} value={p}>{p}</option>
        ))}
      </select>

      <button onClick={addItem} style={{ marginLeft: "10px" }}>
        Add
      </button>

      {/* TABLE */}
      <h3 style={{ marginTop: "20px" }}>📋 Items</h3>

      <table
        style={{
          width: "50%",
          marginTop: "10px",
          borderCollapse: "collapse",
          textAlign: "center",
        }}
      >
        <thead style={{ backgroundColor: "#3498db", color: "white" }}>
          <tr>
            <th style={{ padding: "10px" }}>Select</th>
            <th>Item</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {items.map((it, index) => (
            <tr key={index}>
              <td>
                <input
                  type="checkbox"
                  checked={it.selected}
                  onChange={() => toggleSelect(index)}
                />
              </td>

              <td>{it.name}</td>

              <td>
                <button
                  onClick={() => deleteItem(index)}
                  style={{
                    backgroundColor: it.selected ? "#e74c3c" : "#bdc3c7",
                    color: "white",
                    border: "none",
                    padding: "5px 10px",
                    borderRadius: "5px",
                    cursor: it.selected ? "pointer" : "not-allowed",
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Sample5;