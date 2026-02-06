const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "shailesh",
  database: "taskflow_db",
});

db.connect((err) => {
  if (err) {
    console.error("DB connection failed:", err);
    return;
  }
  console.log("MySQL Connected");
});

// GET tasks
app.get("/tasks", (req, res) => {
  db.query("SELECT * FROM tasks", (err, results) => {
    if (err) res.status(500).send("Error fetching tasks");
    else res.json(results);
  });
});

// ADD task
app.post("/tasks", (req, res) => {
  const { title, status } = req.body;
  db.query(
    "INSERT INTO tasks (title, status) VALUES (?, ?)",
    [title, status],
    (err) => {
      if (err) res.status(500).send("Error adding task");
      else res.json({ message: "Task added" });
    }
  );
});

// DELETE task
app.delete("/tasks/:id", (req, res) => {
  const id = req.params.id;
  db.query("DELETE FROM tasks WHERE id = ?", [id], (err) => {
    if (err) res.status(500).send("Error deleting task");
    else res.json({ message: "Task deleted" });
  });
});

// Update task status
app.put("/tasks/:id", (req, res) => {
  const id = req.params.id;
  const { status } = req.body;

  const sql = "UPDATE tasks SET status = ? WHERE id = ?";
  db.query(sql, [status, id], (err) => {
    if (err) {
      res.status(500).send("Error updating task");
    } else {
      res.json({ message: "Task updated successfully" });
    }
  });
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});
