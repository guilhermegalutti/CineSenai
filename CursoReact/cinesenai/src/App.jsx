
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";
import { Rodape } from "./components/Rodape"
import DetalheFilme from "./pages/DetalheFilme"
import Login from "./pages/Login";
import Sessoes from "./pages/Sessoes";

function App() {

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/filmes/:id" element={<DetalheFilme />} />
        <Route path="*" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/sessoes" element={<Sessoes />} />
      </Routes>

      <Rodape />
    </BrowserRouter>
  );
}

export default App;
