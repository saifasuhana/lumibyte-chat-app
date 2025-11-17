const { v4: uuidv4 } = require("uuid");

let sessions = [];

function createSession(title) {
  const s = {
    id: uuidv4(),
    title: title || `Session ${sessions.length + 1}`,
    createdAt: new Date().toISOString(),
    messages: []
  };
  sessions.unshift(s);
  return s;
}

function getSession(id) {
  return sessions.find((s) => s.id === id);
}

function addMessage(sessionId, message) {
  const s = getSession(sessionId);
  if (!s) return null;
  s.messages.push(message);
  return s;
}

function mockResponseForQuestion(question) {
  return {
    text: `Mock answer to: "${question}". Below is the structured data.`,
    table: {
      columns: ["Metric", "Value", "Note"],
      rows: [
        ["Total Users", 1200, "Monthly active"],
        ["Sales", "$42,000", "Last month"],
        ["Growth", "8%", "Positive trend"],
      ],
      description: "Sample analytics data table."
    }
  };
}

module.exports = {
  sessions,
  createSession,
  getSession,
  addMessage,
  mockResponseForQuestion
};
