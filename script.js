const express = require("express");

const app = express();
const port = process.env.PORT || 3000;
const books = [];

app.use(express.json());

app.get("/health", (req, res) => {
  res.sendStatus(200);
});

app.get("/books", (req, res) => {
  res.json(books);
});

app.post("/books", (req, res) => {
  const { title, author } = req.body || {};

  if (
    typeof title !== "string" ||
    title.trim() === "" ||
    typeof author !== "string" ||
    author.trim() === ""
  ) {
    return res.status(400).json({ error: "Title and author are required." });
  }

  const book = {
    title: title.trim(),
    author: author.trim(),
    finished: false,
  };

  books.push(book);
  res.status(201).json(book);
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});