const express = require("express");
const app = express();


app.use(express.json());

//Data of the Table

let todos = [
  { id: 1, title: "Learn Express", completed: false },
  { id: 2, title: "Build Todo API", completed: true },
  { id: 3, title: "Learn Node.js", completed: false },
  { id: 4, title: "Practice JavaScript", completed: true },
  { id: 5, title: "Create REST API", completed: false },
];

// Get A Todo

app.get("/all-todos", (req, res) => {
  return res
    .status(200)
    .json({ message: "Useer data fetch successfully", todos });
});

// Get A SINGLE Todo

app.get("/todo/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find((todoId) => todoId.id === id);
  return res.status(200).json({ message: "User data fetched", todo });
});

// Creat A Todo

app.post("/add-todo", (req, res) => {
  const newtodo = {
    id: todos.length + 1,
    title: req.body.title,
    completed: req.body.completed,
  };
  todos.push(newtodo);
  return res.status(200).json({ message: "Todo list added successfully",newtodo });
});

// PARTIAL UPDATE Todo

app.patch("/single-update/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find((todoId) => todoId.id === id);
  todo.title = req.body.title;
  return res.status(200).json({ message: "User data updated Succesfully", todo });
});

// UPDATE COMPLETE Todo

app.put("/update/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find((todoId) => todoId.id === id);
  todo.title = req.body.title;
  todo.completed = req.body.completed;
  return res.status(200).json({ message: "User data updated Succesfully", todo });
});

// Delete Todo

app.delete("/delete/:id", (req, res) => {
  const id = parseInt(req.params.id);
  todos = todos.filter((todoId) => todoId.id !== id);
  return res.status(201).json({ message: "User data deleted Succesfully", todos });
});


app.listen(1200, () => {
  console.log("Server is working");
});
