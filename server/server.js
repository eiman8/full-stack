import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// app.get("/api/message", (req, res) => {
//   res.json({ text: "Hello from the Express Backend" });
// });

app.get("/", (req, res) => {
  res.send("home");
});

app.get("/about", (req, res) => {
  res.send("about me");
});

app.get("/contact", (req, res) => {
  res.send("contact me");
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}...`);
});
