import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let messages = [];

app.get("/api/messages", (req, res) => {
  res.json(messages);
});

app.post("/api/messages", (req, res) => {
  const { author, content } = req.body;
  const msg = { author, content, time: new Date().toISOString() };
  messages.push(msg);
  res.json(msg);
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log("Backend running on port " + port));

