const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { OpenAI } = require("openai");
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(cors());
app.use(bodyParser.json());

// Initialize OpenAI with your API key (replace with your actual key)
const openai = new OpenAI({
  apiKey: "sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx", // Replace with your API key
});

// Endpoint for receiving chat messages from the frontend
app.post("/mentor-chat", async (req, res) => {
  const userMessage = req.body.message;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo", // or "gpt-4" depending on access
      messages: [{ role: "user", content: userMessage }],
      max_tokens: 150,
      temperature: 0.7,
    });

    const reply = response.choices[0].message.content;
    res.json({ reply });
  } catch (err) {
    console.error("OpenAI error:", err.message);
    res.status(500).json({ error: "Failed to get response from Mentor" });
  }
});

// Socket.IO communication
io.on('connection', (socket) => {
  console.log('New client connected');

  // Receive message from client
  socket.on("chatMessage", async (msg) => {
    console.log("Message from client:", msg);

    let reply = "Sorry, I didn’t understand that. Try asking about internships, resumes, or interview tips.";

    if (msg.toLowerCase().includes("internship")) {
      reply = "To apply for internships, use the Internship Search section!";
    } else if (msg.toLowerCase().includes("resume")) {
      reply = "You can generate a resume using the Resume Builder. Just click 'Generate Resume'.";
    } else if (msg.toLowerCase().includes("cover letter")) {
      reply = "The Resume Builder also helps you generate personalized cover letters.";
    } else if (msg.toLowerCase().includes("interview") || msg.toLowerCase().includes("prep")) {
      reply = "Visit the Interview Prep section to practice with mock interviews and common questions.";
    }

    // Emit the reply back to the client
    socket.emit("mentorReply", reply);
  });

  // Disconnect client
  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

const PORT = 3000;
server.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
