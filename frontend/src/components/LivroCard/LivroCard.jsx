import { Link } from "react-router-dom";
import styles from "./LivroCard.module.css";

export default function LivroCard({ livro, onDelete }) {
  return (
    <div className={styles.card}>
      <div className={styles.info}>
        <h2 className={styles.titulo}>{livro.titulo}</h2>
        <p className={styles.autor}>{livro.autor}</p>
        <p className={styles.detalhes}>
          {livro.ano_publicacao} • {livro.genero}
        </p>
        <p className={styles.preco}>R$ {livro.preco.toFixed(2)}</p>
      </div>

      <div className={styles.actions}>
        <Link to={`/livros/${livro.id}`} className={styles.linkVer}>
          Ver
        </Link>
        <Link to={`/livros/editar/${livro.id}`} className={styles.linkEditar}>
          Editar
        </Link>
        <button onClick={() => onDelete(livro.id)} className={styles.btnExcluir}>
          Excluir
        </button>
      </div>
    </div>
  );
}