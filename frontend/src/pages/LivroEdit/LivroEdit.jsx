import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import LivroService from "../../services/livroService";
import LivroForm from "../../components/LivroForm/LivroForm";
import styles from "./LivroEdit.module.css";

export default function LivroEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [livro, setLivro] = useState(null);

  useEffect(() => {
    LivroService.buscarPorId(id).then((res) => setLivro(res.data.livro));
  }, [id]);

  const handleUpdate = async (data) => {
    await LivroService.atualizar(id, data);
    navigate("/livros");
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Editar Livro</h1>
      {livro ? (
        <LivroForm initialData={livro} onSubmit={handleUpdate} />
      ) : (
        <p className={styles.loading}>Carregando...</p>
      )}
    </div>
  );
}
