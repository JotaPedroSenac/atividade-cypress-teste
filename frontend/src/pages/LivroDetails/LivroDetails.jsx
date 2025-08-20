import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import LivroService from "../../services/livroService";
import styles from "./LivroDetails.module.css";

export default function LivroDetails() {
  const { id } = useParams();
  const [livro, setLivro] = useState(null);

  useEffect(() => {
    LivroService.buscarPorId(id).then((res) => setLivro(res.data.livro));
  }, [id]);

  if (!livro) return <p className={styles.loading}>Carregando...</p>;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{livro.titulo}</h1>
      <p className={styles.info}><strong>Autor:</strong> {livro.autor}</p>
      <p className={styles.info}><strong>Ano:</strong> {livro.ano_publicacao}</p>
      <p className={styles.info}><strong>Gênero:</strong> {livro.genero}</p>
      <p className={styles.info}><strong>Preço:</strong> R$ {livro.preco.toFixed(2)}</p>
      <Link to="/livros" className={styles.linkBack}>Voltar</Link>
    </div>
  );
}
