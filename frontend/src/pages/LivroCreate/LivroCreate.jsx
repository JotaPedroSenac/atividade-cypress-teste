import { useNavigate } from "react-router-dom";
import LivroService from "../../services/livroService";
import LivroForm from "../../components/LivroForm/LivroForm";

export default function LivroCreate() {
  const navigate = useNavigate();

  const handleCreate = async (data) => {
    await LivroService.criar(data);
    navigate("/livros");
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Adicionar Livro</h1>
      <LivroForm onSubmit={handleCreate} />
    </div>
  );
}
