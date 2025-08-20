import api from "./api";

const LivroService = {
  listar: () => api.get("/livros"),

  buscarPorId: (id) => api.get(`/livros/${id}`),

  buscarPorTitulo: (titulo) =>
    api.get(`/livros/busca`, { params: { titulo } }),

  criar: (data) => api.post("/livros", data),

  atualizar: (id, data) => api.put(`/livros/${id}`, data),

  deletar: (id) => api.delete(`/livros/${id}`),
};

export default LivroService;