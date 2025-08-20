import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LivroService from "../../services/livroService";
import LivroCard from "../../components/LivroCard/LivroCard";
import styles from "./LivroList.module.css";

export default function LivroList() {
  const [livros, setLivros] = useState([]);
  const [search, setSearch] = useState("");

  const carregarLivros = async () => {
    try {
      const res = await LivroService.listar();
      setLivros(res.data);
    } catch (error) {
      console.error("Erro ao carregar livros:", error);
    }
  };

  useEffect(() => {
    carregarLivros();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (search.trim() === "") {
      carregarLivros();
      return;
    }

    try {
      const res = await LivroService.buscarPorTitulo(search);
      setLivros(res.data.livros || []);
    } catch (error) {
      console.error("Erro na busca:", error);
      alert("Nenhum livro encontrado");
      setLivros([]);
    }
  };

  const handleDelete = async (id) => {
    if (confirm("Deseja realmente excluir este livro?")) {
      try {
        await LivroService.deletar(id);
        setLivros(livros.filter((l) => l.id !== id));
      } catch (error) {
        console.error("Erro ao excluir livro:", error);
      }
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Lista de Livros</h1>

      <form onSubmit={handleSearch} className={styles.searchForm}>
        <input
          type="text"
          placeholder="Buscar por título..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={styles.input}
        />
        <button type="submit" className={styles.buttonBlue}>
          Buscar
        </button>
      </form>

      <Link to="/livros/novo" className={styles.buttonGreen}>
        + Novo Livro
      </Link>

      <div className={styles.list}>
        {livros.map((livro) => (
          <LivroCard key={livro.id} livro={livro} onDelete={handleDelete} />
        ))}
      </div>

      {livros.length === 0 && (
        <p className={styles.emptyMessage}>Nenhum livro encontrado</p>
      )}
    </div>
  );
}
