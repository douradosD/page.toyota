import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Vehicles from "./pages/Vehicles";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/veiculos"
          element={<Vehicles />}
        />

        <Route
          path="/contato"
          element={<Contact />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;