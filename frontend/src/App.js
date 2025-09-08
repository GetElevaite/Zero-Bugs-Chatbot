import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SinglePageChat from "./components/Chat/SinglePageChat";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SinglePageChat />} />
          <Route path="/chat" element={<SinglePageChat />} />
        </Routes>
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;