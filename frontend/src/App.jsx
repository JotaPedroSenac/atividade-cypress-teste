import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home/Home";
import LivroList from "./pages/LivroList/LivroList";
import LivroCreate from "./pages/LivroCreate/LivroCreate";
import LivroEdit from "./pages/LivroEdit/LivroEdit";
import LivroDetails from "./pages/LivroDetails/LivroDetails";

export default function App() {
  return (
    <BrowserRouter>
      <nav className="p-4 bg-gray-800 text-white flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/livros">Livros</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/livros" element={<LivroList />} />
        <Route path="/livros/novo" element={<LivroCreate />} />
        <Route path="/livros/editar/:id" element={<LivroEdit />} />
        <Route path="/livros/:id" element={<LivroDetails />} />
      </Routes>
    </BrowserRouter>
  );
}