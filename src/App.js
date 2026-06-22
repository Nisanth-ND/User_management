import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [users, setUsers] = useState([]);

  const [name, setName] = useState("");

  const [age, setAge] = useState("");

  const [editingId, setEditingId] = useState(null);

  const API = "http://localhost:5000/users";



  const loadUsers = async () => {
    const res = await axios.get(API);
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);



  const handleSubmit = async () => {

    if (!name || !age) {
      alert("Enter Name and Age");
      return;
    }

    if (editingId) {
      await axios.put(API + "/" + editingId, {
        name,
        age,
      });

      setEditingId(null);
    } else {
      await axios.post(API, {
        name,
        age,
      });
    }

    setName("");
    setAge("");

    loadUsers();
  };



  const editUser = (user) => {
    setEditingId(user._id);
    setName(user.name);
    setAge(user.age);
  };



  const deleteUser = async (id) => {
    await axios.delete(API + "/" + id);
    loadUsers();
  };



  return (
    <div
      style={{
        width: "600px",
        margin: "40px auto",
        fontFamily: "Arial",
      }}
    >
      <h1>User Management</h1>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          width: "100%",
          padding: 10,
          marginBottom: 10,
        }}
      />

      <input
        placeholder="Age"
        type="number"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        style={{
          width: "100%",
          padding: 10,
          marginBottom: 10,
        }}
      />

      <button
        onClick={handleSubmit}
        style={{
          padding: 10,
          width: "100%",
          background: "#1976d2",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        {editingId ? "Update User" : "Add User"}
      </button>

      <hr />

      <h2> User List </h2>

      {users.map((user) => (
        <div
          key={user._id}
          style={{
            border: "1px solid #ddd",
            padding: 10,
            marginBottom: 10,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <div>
            <h3>{user.name}</h3>
            <p>Age : {user.age}</p>
          </div>

          <div>
            <button
              onClick={() => editUser(user)}
              style={{
                marginRight: 10,
                background: "orange",
                border: "none",
                padding: 8,
              }}
            >
              Edit
            </button>

            <button
              onClick={() => deleteUser(user._id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: 8,
              }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;