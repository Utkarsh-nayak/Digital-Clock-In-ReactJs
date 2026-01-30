import React, { useState } from "react";
import Clock from "./Clock";

const App = () => {
  const [color, setcolor] = useState("red");
  return (
    <div>
      <h1>Digital Clock In ReactJs</h1>
      <select onChange={(e) => setcolor(e.target.value)}>
        <option value="red">Red</option>
        <option value="blue">Blue</option>
        <option value="green">Green</option>
        <option value="orange">Orange</option>
      </select>
      <Clock color={color} />
    </div>
  );
};

export default App;
