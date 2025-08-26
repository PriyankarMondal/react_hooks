// import React from "react";

// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import About from "./pages/About";
// import Team from "./pages/Team";
// import Contact from "./pages/Contact";

// import Navbar from "./components/Navbar";

// const App = () => {
//   return (
//     <>
//       <Router>
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/team" element={<Team />} />
//           <Route path="/contact" element={<Contact />} />
//         </Routes>
//       </Router>
//     </>
//   );
// };

// export default App;

// ************************************************************************************* counter
// import React from "react";
// import Counter from "./components/Counter";

// function App() {
//   return (
//     <div>
//       <Counter />
//     </div>
//   );
// }

// export default App;


// ****************************************************************************************

// Custom Hook

// function useCounter(initialValue = 0) {
//   const [count, setCount] = useState(initialValue);
//   const increment = () => setCount(count + 1);
//   return { count, increment };
// }

// // Component
// function Counter() {
//   const { count, increment } = useCounter(5);
//   return <button onClick={increment}>Count: {count}</button>;
// }

// *********************************************************************************************

// import React, { useState } from "react";

// // 🔹 Step 1: Create the Custom Hook
// function useCounter(initialValue = 0) {
//   const [count, setCount] = useState(initialValue);

//   const increment = () => setCount(prev => prev + 1);
//   const decrement = () => setCount(prev => prev - 1);
//   const reset = () => setCount(initialValue);

//   // 🔹 Step 2: Return state + functions
//   return { count, increment, decrement, reset };
// }

// // 🔹 Step 3: Use Custom Hook inside a Component
// function CounterComponent() {
//   const { count, increment, decrement, reset } = useCounter(5); // start from 5

//   return (
//     <div>
//       <h2>Count: {count}</h2>
//       <button onClick={increment}> Increment</button>
//       <button onClick={decrement}> Decrement</button>
//       <button onClick={reset}> Reset</button>
//     </div>
//   );
// }

// export default CounterComponent;


// **************************************************************************************


import React, { useState } from "react";

// 🔹 Custom Hook
function useCounter() {
  const [count, setCount] = useState(10);

  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);

  return { count, increase, decrease };

}

// 🔹 Component using the Hook
function App() {
  const { count, increase, decrease } = useCounter();

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>
    </div>
  );
}

export default App;
