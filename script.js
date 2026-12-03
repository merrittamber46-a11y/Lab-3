const express = require("express");

const app = express();
const port = process.env.PORT || 3000;
const books = [];
let nextBookId = 1;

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
    id: nextBookId++,
    title: title.trim(),
    author: author.trim(),
    finished: false,
  };

  books.push(book);
  res.status(201).json(book);
});

app.put("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: "Book ID must be a positive integer." });
  }

  const book = books.find((item) => item.id === id);
  if (!book) {
    return res.status(404).json({ error: "Book not found." });
  }

  const { title, author, finished } = req.body || {};
  if (
    typeof title !== "string" ||
    title.trim() === "" ||
    typeof author !== "string" ||
    author.trim() === "" ||
    typeof finished !== "boolean"
  ) {
    return res.status(400).json({
      error: "Title, author, and a boolean finished value are required.",
    });
  }

  book.title = title.trim();
  book.author = author.trim();
  book.finished = finished;

  res.json(book);
});

app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: "Book ID must be a positive integer." });
  }

  const bookIndex = books.findIndex((book) => book.id === id);
  if (bookIndex === -1) {
    return res.status(404).json({ error: "Book not found." });
  }

  books.splice(bookIndex, 1);
  res.status(204).end();
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});