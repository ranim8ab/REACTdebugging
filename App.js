import React, { useState } from "react";
import Counter from "./Counter";
import UserProfile from "./UserProfile";

/*
  DEBUG NOTES:
  - Fixed incorrect state type for count (string → number)
  - Passed missing user prop to UserProfile component
*/

function App() {
  // FIX: Initialized count as a number instead of a string
  // REASON: String values caused concatenation instead of numeric increment
  const [count, setCount] = useState(0);

  // User state remains unchanged and is used for props passing
  const [user] = useState({ name: "Alice" });

  return (
    <div>
      <h1>React Debugging Demo</h1>

      {/* Counter receives count and setCount correctly */}
      <Counter count={count} setCount={setCount} />

      {/* 
        FIX: Passed user prop to UserProfile component
        REASON: Prevented undefined props and runtime error
      */}
      <UserProfile user={user} />
    </div>
  );
}

export default App;


