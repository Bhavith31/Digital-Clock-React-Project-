import React, { useState, useEffect } from "react";

function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer); // cleanup
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>⏰ Digital Clock</h2>
      <h1>{time.toLocaleTimeString()}</h1>
      <p>{time.toDateString()}</p>
    </div>
  );
}

export default App;