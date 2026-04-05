import React, { useState } from "react";

function LiveTable() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    role: "",
  });

  const [data, setData] = useState([]);

  // Handle input change (LIVE preview)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle submit (ADD to table)
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.age || !formData.role) {
      alert("Please fill all fields");
      return;
    }

    setData([...data, formData]);

    // Clear input after submit
    setFormData({ name: "", age: "", role: "" });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Employee Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="number"
          name="age"
          placeholder="Enter Age"
          value={formData.age}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="role"
          placeholder="Enter Job Role"
          value={formData.role}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Add</button>
      </form>

      <h2>Employee Table</h2>

      <table border="1" style={{ margin: "20px auto" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {/* Stored Data */}
          {data.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.age}</td>
              <td>{item.role}</td>
            </tr>
          ))}
          {/* LIVE Preview */}
          {formData.name || formData.age || formData.role ? (
            <tr style={{ backgroundColor: "#f0f0f0" }}>
              <td>{formData.name}</td>
              <td>{formData.age}</td>
              <td>{formData.role}</td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}

export default LiveTable;