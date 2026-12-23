import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { createApp } from "../src/app.js";

describe("Notes API", () => {
  let app;

  beforeEach(() => {
    app = createApp();
  });

  // TEST 1: Create a note
  it("should create a new note", async () => {
    const response = await request(app)
      .post("/notes")
      .send({
        title: "My first note",
        content: "Learning Node.js"
      });

    expect(response.status).toBe(201);
    expect(response.body.title).toBe("My first note");
  });

  // TEST 2: Get all notes
  it("should return all notes", async () => {
    await request(app)
      .post("/notes")
      .send({ title: "Note 1" });

    const response = await request(app).get("/notes");

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
  });

  // TEST 3: Get one note
  it("should return a single note", async () => {
    const created = await request(app)
      .post("/notes")
      .send({ title: "Test note" });

    const response = await request(app)
      .get(`/notes/${created.body.id}`);

    expect(response.status).toBe(200);
    expect(response.body.title).toBe("Test note");
  });

  // TEST 4: Update note
  it("should update an existing note", async () => {
    const created = await request(app)
      .post("/notes")
      .send({ title: "Old title" });

    const response = await request(app)
      .put(`/notes/${created.body.id}`)
      .send({
        title: "Updated title",
        content: "Updated content"
      });

    expect(response.status).toBe(200);
    expect(response.body.title).toBe("Updated title");
  });

  // TEST 5: Delete note
  it("should delete a note", async () => {
    const created = await request(app)
      .post("/notes")
      .send({ title: "Delete me" });

    const response = await request(app)
      .delete(`/notes/${created.body.id}`);

    expect(response.status).toBe(204);
  });

  // TEST 6: Reject empty title
  it("should reject an empty title", async () => {
    const response = await request(app)
      .post("/notes")
      .send({ title: "" });

    expect(response.status).toBe(400);
    expect(response.body.error).toBeDefined();
  });

  // TEST 7: Reject missing title
  it("should reject a missing title", async () => {
    const response = await request(app)
      .post("/notes")
      .send({ content: "No title" });

    expect(response.status).toBe(400);
  });

  // TEST 8: Reject title longer than 100 characters
  it("should reject a title exceeding 100 characters", async () => {
    const response = await request(app)
      .post("/notes")
      .send({ title: "A".repeat(101) });

    expect(response.status).toBe(400);
  });

  // TEST 9: Return 404 for missing note
  it("should return 404 for a missing note", async () => {
    const response = await request(app).get("/notes/999");

    expect(response.status).toBe(404);
  });

  // TEST 10: Reject invalid note ID
  it("should reject an invalid note ID", async () => {
    const response = await request(app).get("/notes/abc");

    expect(response.status).toBe(400);
  });

  // TEST 11: Reject invalid content
  it("should reject non-string content", async () => {
    const response = await request(app)
      .post("/notes")
      .send({
        title: "Valid title",
        content: 123
      });

    expect(response.status).toBe(400);
  });

  // TEST 12: Reject content longer than 1000 characters
  it("should reject content exceeding 1000 characters", async () => {
    const response = await request(app)
      .post("/notes")
      .send({
        title: "Valid title",
        content: "A".repeat(1001)
      });

    expect(response.status).toBe(400);
  });
});
