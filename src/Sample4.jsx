import React, { useState } from "react";

const productList = [
  { name: "Laptop", price: 50000 },
  { name: "Mobile", price: 20000 },
  { name: "Headphones", price: 2000 },
  { name: "Keyboard", price: 1500 },
];

const companyList = ["Dell", "HP", "Apple", "Samsung", "Sony"];

function Sample4() {
  const [item, setItem] = useState({
    name: "",
    price: 0,
    quantity: 1,
    company: "",
    date: "",
    selected: false,
  });

  const [items, setItems] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "name") {
      const selectedProduct = productList.find((p) => p.name === value);
      setItem({
        ...item,
        name: value,
        price: selectedProduct ? selectedProduct.price : 0,
      });
    } else {
      setItem({ ...item, [name]: value });
    }
  };

  const addItem = () => {
    if (!item.name || !item.company) return;

    setItems([...items, item]);

    setItem({
      name: "",
      price: 0,
      quantity: 1,
      company: "",
      date: "",
      selected: false,
    });
  };

  const deleteAll = () => setItems([]);

  // 🔥 Toggle checkbox
  const toggleSelect = (index) => {
    const updated = [...items];
    updated[index].selected = !updated[index].selected;
    setItems(updated);
  };

  // 🔥 Delete ONLY if selected
  const deleteItem = (index) => {
    if (!items[index].selected) {
      alert("Please select the checkbox before deleting");
      return;
    }

    setItems(items.filter((_, i) => i !== index));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2 style={{ color: "#2c3e50" }}>🛒 Shopping Cart</h2>

      {/* FORM */}
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <select name="name" value={item.name} onChange={handleChange}>
          <option value="">Select Item</option>
          {productList.map((p, i) => (
            <option key={i} value={p.name}>{p.name}</option>
          ))}
        </select>

        <input value={item.price} readOnly />

        <input
          type="number"
          name="quantity"
          value={item.quantity}
          onChange={handleChange}
          min="1"
        />

        <select name="company" value={item.company} onChange={handleChange}>
          <option value="">Select Company</option>
          {companyList.map((c, i) => (
            <option key={i} value={c}>{c}</option>
          ))}
        </select>

        <input
          type="date"
          name="date"
          value={item.date}
          onChange={handleChange}
        />
      </div>

      {/* BUTTONS */}
      <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
        <button onClick={addItem}>Add</button>
        <button onClick={deleteAll}>Clear</button>
      </div>

      {/* TABLE */}
      <h3 style={{ marginTop: "30px" }}>📋 Cart Items</h3>

      <table
        style={{
          width: "100%",
          marginTop: "10px",
          borderCollapse: "collapse",
          textAlign: "center",
        }}
      >
        <thead style={{ backgroundColor: "#3498db", color: "white" }}>
          <tr>
            <th>Select</th>
            <th>Item</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Total</th>
            <th>Company</th>
            <th>Delivery</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {items.map((it, index) => {
            const total = it.price * it.quantity;

            return (
              <tr key={index}>
                <td>
                  <input
                    type="checkbox"
                    checked={it.selected}
                    onChange={() => toggleSelect(index)}
                  />
                </td>

                <td>{it.name}</td>
                <td>₹{it.price}</td>
                <td>{it.quantity}</td>
                <td>₹{total}</td>
                <td>{it.company}</td>
                <td>{it.date}</td>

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
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default Sample4;