const express = require("express");
const cors = require("cors");
const path = require("path");
const {
  sessions,
  createSession,
  getSession,
  addMessage,
  mockResponseForQuestion
} = require("./mockData");

const app = express();
app.use(cors());
app.use(express.json());

// ---------------- API ROUTES -----------------

app.get("/api/sessions", (req, res) => {
  const list = sessions.map(s => ({
    id: s.id,
    title: s.title,
    createdAt: s.createdAt
  }));
  res.json({ sessions: list });
});

app.get("/api/new-chat", (req, res) => {
  const s = createSession();
  res.json({ sessionId: s.id, title: s.title });
});

app.get("/api/session/:id", (req, res) => {
  const s = getSession(req.params.id);
  if (!s) return res.status(404).json({ error: "Session not found" });
  res.json({ session: s });
});

app.post("/api/chat/:id", (req, res) => {
  const { question } = req.body;
  const sessionId = req.params.id;
  const session = getSession(sessionId);

  if (!session) return res.status(404).json({ error: "Session not found" });

  addMessage(sessionId, {
    role: "user",
    text: question,
    time: new Date().toISOString()
  });

  const response = mockResponseForQuestion(question);

  addMessage(sessionId, {
    role: "assistant",
    text: response.text,
    table: response.table,
    time: new Date().toISOString()
  });

  res.json({ answer: response });
});

// ------------- SERVE REACT BUILD (Later) -------------
app.use(express.static(path.join(__dirname, "build")));

app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "build", "index.html"));
});

// -----------------------------------------------------

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
