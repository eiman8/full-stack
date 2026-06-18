import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    fetch("http://localhost:3000/api/message")
      .then((res) => res.json())
      .then((data) => setMessage(data.text))
      .catch((err) => {
        console.error("Error fetching data:", err);
        setMessage("Failed to load backend message.");
      });
  }, []);
  return (
    <div>
      <h1>{message}</h1>
    </div>
  );
}

export default App;
