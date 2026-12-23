import express from "express";

export function createApp() {
  const app = express();

  app.use(express.json());

  // In-memory storage
  let notes = [];
  let nextId = 1;

  // CREATE NOTE
  app.post("/notes", (req, res) => {
    const { title, content = "" } = req.body;

    if (
      typeof title !== "string" ||
      title.trim().length === 0
    ) {
      return res.status(400).json({
        error: "Title is required and must be a non-empty string"
      });
    }

    if (title.trim().length > 100) {
      return res.status(400).json({
        error: "Title must not exceed 100 characters"
      });
    }

    if (
      typeof content !== "string" ||
      content.length > 1000
    ) {
      return res.status(400).json({
        error: "Content must be a string of at most 1000 characters"
      });
    }

    const note = {
      id: nextId++,
      title: title.trim(),
      content
    };

    notes.push(note);

    return res.status(201).json(note);
  });

  // GET ALL NOTES
  app.get("/notes", (req, res) => {
    return res.status(200).json(notes);
  });

  // GET SINGLE NOTE
  app.get("/notes/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "Invalid note ID"
      });
    }

    const note = notes.find((n) => n.id === id);

    if (!note) {
      return res.status(404).json({
        error: "Note not found"
      });
    }

    return res.status(200).json(note);
  });

  // UPDATE NOTE
  app.put("/notes/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "Invalid note ID"
      });
    }

    const note = notes.find((n) => n.id === id);

    if (!note) {
      return res.status(404).json({
        error: "Note not found"
      });
    }

    const { title, content = "" } = req.body;

    if (
      typeof title !== "string" ||
      title.trim().length === 0
    ) {
      return res.status(400).json({
        error: "Title is required"
      });
    }

    if (
      title.trim().length > 100 ||
      typeof content !== "string" ||
      content.length > 1000
    ) {
      return res.status(400).json({
        error: "Invalid title or content"
      });
    }

    note.title = title.trim();
    note.content = content;

    return res.status(200).json(note);
  });

  // DELETE NOTE
  app.delete("/notes/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "Invalid note ID"
      });
    }

    const index = notes.findIndex((n) => n.id === id);

    if (index === -1) {
      return res.status(404).json({
        error: "Note not found"
      });
    }

    notes.splice(index, 1);

    return res.status(204).send();
  });

  return app;
}
