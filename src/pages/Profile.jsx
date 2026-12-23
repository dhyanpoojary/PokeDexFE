import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FiSend } from "react-icons/fi";
import { io } from "socket.io-client";

let socket = io("https://pokedexbe-k6bm.onrender.com/");

function Profile({ theme = "sakura" }) {
  let [chat, setChat] = useState([]);
  let [message, setMessage] = useState("");
  let [username, setUsername] = useState(null);
  let endRef = useRef(null);

  let nav = useNavigate();

  useEffect(() => {
    axios
      .get("https://pokedexbe-k6bm.onrender.com/profile", { withCredentials: true })
      .then((res) => {
        setUsername(res.data.username || res.data);
      })
      .catch(() => {
        nav("/login");
      });
  }, [nav]);

  useEffect(() => {
    socket.on("history", (data) => setChat(data));
    socket.emit("getHistory");

    socket.on("message", (data) => setChat((prev) => [...prev, data]));

    return () => {
      socket.off("history");
      socket.off("message");
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  function sendMessage() {
    if (username && message) {
      socket.emit("message", { username, message });
      setMessage("");
    }
  }

  function handleLogout() {
    axios
      .post("https://pokedexbe-k6bm.onrender.com/logout", {}, { withCredentials: true })
      .then(() => {
        nav("/login");
      })
      .catch(() => {
        nav("/login");
      });
  }

  return (
    <div className={`home-page ${theme}`}>
      <div className="particles-background">
        {Array.from({ length: 30 }).map((_, i) => (
          <span
            className="particle"
            key={i}
            style={{
              "--left": `${(i * 37) % 100}%`,
              "--delay": `-${(i * 1.7) % 12}s`,
              "--duration": `${8 + (i % 6)}s`,
              "--size": `${theme === "sakura" ? 12 + (i % 5) * 3 : 6 + (i % 4) * 3}px`,
            }}
          />
        ))}
      </div>

      <div className="home">
        <div className="container">
          <h2 className="home-h1">
          PokeChat 
          </h2>

          <div className="button-group">

            <button onClick={handleLogout} style={{ backgroundColor: "#dc3545" }} className="home-button">
              Logout
            </button>
          </div>

          <div className="chat-box">
            <div className="chat-messages">
              {chat.map((data, index) => (
                <div
                  key={index}
                  className={`chat-row ${data.username === username ? "sent" : "received"}`}
                >
                  <div className="chat-sender">{data.username}</div>
                  <span className={`chat-bubble ${data.username === username ? "sent" : "received"}`}>
                    {data.message}
                  </span>
                </div>
              ))}
              <div ref={endRef} />
            </div>
            <div className="chat-input-area">
              <div className="chat-input-row">
                <input
                  type="text"
                  className="chat-input"
                  placeholder="Type a message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") sendMessage();
                  }}
                />
                <button className="send-btn" onClick={sendMessage}>
                  <FiSend style={{ color: "inherit" }} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;