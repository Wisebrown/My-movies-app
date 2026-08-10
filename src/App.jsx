import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import homePage from "./components/homePage";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
        <h1 className="text-4xl font-bold">Hello Tailwind</h1>
      </div> */}
      <homePage/>
    </>
  );
}

export default App;
