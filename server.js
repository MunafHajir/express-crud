const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

let todos = [];

app.get("/todo", (req, res) => {
  try {
    res.status(200).json({ todos: todos });
  } catch (err) {
    res.status(500).send();
  }
});

app.post("/todo", (req, res) => {
  try {
    const body = req.body;
    if (!body || !body.todo) {
      return res.status(400).send({ message: "todo not found" });
    }

    todos.push(body.todo);

    return res.status(200).send({ message: "todo added successfully" });
  } catch (err) {
    res.status(500).send({});
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
