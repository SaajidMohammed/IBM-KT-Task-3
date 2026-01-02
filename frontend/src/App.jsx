import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/patients";

function App() {
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    disease: ""
  });
  const [editId, setEditId] = useState(null);

  // GET all patients
  const fetchPatients = async () => {
    const response = await fetch(API_URL);
    const data = await response.json();
    setPatients(data);
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  // POST or PUT
  const handleSubmit = async () => {
    if (!formData.name || !formData.age || !formData.disease) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      // PUT
      await fetch(`${API_URL}/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });
      setEditId(null);
    } else {
      // POST
      await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });
    }

    setFormData({ name: "", age: "", disease: "" });
    fetchPatients();
  };

  // DELETE
  const deletePatient = async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });
    fetchPatients();
  };

  // EDIT
  const editPatient = (patient) => {
    setFormData({
      name: patient.name,
      age: patient.age,
      disease: patient.disease
    });
    setEditId(patient.id);
  };

  return (
    <div className="container">
      <h1>🏥 Hospital Management Dashboard</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Patient Name"
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
        />
        <input
          type="number"
          placeholder="Age"
          value={formData.age}
          onChange={(e) =>
            setFormData({ ...formData, age: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Disease"
          value={formData.disease}
          onChange={(e) =>
            setFormData({ ...formData, disease: e.target.value })
          }
        />

        <button onClick={handleSubmit}>
          {editId ? "PUT : Update Patient" : "POST : Add Patient"}
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Disease</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {patients.length === 0 ? (
            <tr>
              <td colSpan="4">No patients found</td>
            </tr>
          ) : (
            patients.map((patient) => (
              <tr key={patient.id}>
                <td>{patient.name}</td>
                <td>{patient.age}</td>
                <td>{patient.disease}</td>
                <td>
                  <button onClick={() => editPatient(patient)}>EDIT</button>
                  <button onClick={() => deletePatient(patient.id)}>
                    DELETE
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
