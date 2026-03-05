import React, { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = time.toLocaleTimeString();
  const formatDate = time.toLocaleDateString();

  return (
    <div className="app">
      <div className="card">
        <h2 className="title">🕒 Hozirgi vaqt</h2>
        <h1 className="clock">)  {formatTime}  (</h1>
        <p className="date">{formatDate}</p>
        <div className="seconds-bar">
          <div
            className="progress"
            style={{ width: `${time.getSeconds() * (100 / 60)}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default App;
