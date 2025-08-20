import { Link } from "react-router-dom";
import styles from "./Home.module.css";

export default function Home() {
    return (
      <div className={styles.container}>
        <h1 className={styles.title}>📚 Sistema de Livros</h1>
        <p className={styles.subtitle}>
          Bem-vindo ao sistema de gerenciamento de livros!
        </p>
  
        <div className={styles.actions}>
          <Link to="/livros" className={styles.buttonBlue}>
            📖 Ver Livros
          </Link>
  
          <Link to="/livros/novo" className={styles.buttonGreen}>
            ➕ Adicionar Livro
          </Link>
        </div>
      </div>
    );
  }