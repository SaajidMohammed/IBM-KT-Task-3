const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
const PORT = 5000;
const DATA_FILE = "./data/patients.json";

app.use(cors());
app.use(express.json());

// Safe read function
const readData = () => {
  try {
    const data = fs.readFileSync(DATA_FILE, "utf-8");
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
};

// Correct write function
const writeData = (data) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// GET all patients
app.get("/patients", (req, res) => {
  res.json(readData());
});

// GET patient by ID
app.get("/patients/:id", (req, res) => {
  const patient = readData().find(p => p.id === req.params.id);
  res.json(patient);
});

// POST add patient
app.post("/patients", (req, res) => {
  const patients = readData();
  const newPatient = {
    id: Date.now().toString(),
    ...req.body
  };
  patients.push(newPatient);
  writeData(patients);
  res.status(201).json(newPatient);
});

// PUT update patient
app.put("/patients/:id", (req, res) => {
  const patients = readData().map(p =>
    p.id === req.params.id ? { ...p, ...req.body } : p
  );
  writeData(patients);
  res.json({ message: "Patient updated successfully" });
});

// DELETE patient
app.delete("/patients/:id", (req, res) => {
  const patients = readData().filter(p => p.id !== req.params.id);
  writeData(patients);
  res.json({ message: "Patient deleted successfully" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
