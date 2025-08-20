import { useState, useEffect } from "react";
import styles from "./LivroForm.module.css";

const generosLivros = [
  "Romance", "Ficção Científica", "Fantasia", "Mistério", "Suspense",
  "Terror", "Aventura", "Drama", "Histórico", "Biografia", "Autobiografia",
  "Poesia", "Humor", "Literatura Clássica", "Literatura Contemporânea",
  "Infantojuvenil", "Young Adult (YA)", "Distopia", "Realismo Mágico",
  "Crônicas", "Ensaios", "Autoajuda", "Espiritualidade", "Religião",
  "Filosofia", "Psicologia", "Ciências Sociais", "Política", "Economia",
  "Educação", "Tecnologia", "Negócios", "Direito", "Medicina", "Ecologia",
  "Viagens", "Gastronomia", "Arte", "Fotografia"
];

export default function LivroForm({ initialData = {}, onSubmit }) {
  const [form, setForm] = useState({
    titulo: "",
    autor: "",
    ano_publicacao: "",
    genero: "",
    preco: "",
  });

  // Atualiza o form apenas quando initialData mudar
  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setForm(prevForm => ({ ...prevForm, ...initialData }));
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prevForm => ({
      ...prevForm,
      [name]: name === "preco" || name === "ano_publicacao" ? Number(value) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        type="text"
        name="titulo"
        placeholder="Título"
        value={form.titulo}
        onChange={handleChange}
        required
        className={styles.input}
      />
      <input
        type="text"
        name="autor"
        placeholder="Autor"
        value={form.autor}
        onChange={handleChange}
        required
        className={styles.input}
      />
      <input
        type="number"
        name="ano_publicacao"
        placeholder="Ano de Publicação"
        value={form.ano_publicacao}
        onChange={handleChange}
        required
        className={styles.input}
      />
      <select
        name="genero"
        value={form.genero}
        onChange={handleChange}
        required
        className={styles.select}
      >
        <option value="">Selecione um gênero</option>
        {generosLivros.map((g, i) => (
          <option key={i} value={g}>{g}</option>
        ))}
      </select>
      <input
        type="number"
        step="0.01"
        name="preco"
        placeholder="Preço"
        value={form.preco}
        onChange={handleChange}
        required
        className={styles.input}
      />
      <button type="submit" className={styles.button}>
        Salvar
      </button>
    </form>
  );
}