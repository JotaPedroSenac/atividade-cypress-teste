describe('Cadastro de livros', () => {

    it('Deve adicionar um novo livro com sucesso', () => {
      cy.visit('http://localhost:5173/livros/novo');
  
      // Preencher o formulário
      cy.get("input[name=titulo]").type("O Senhor dos Anéis");
      cy.get("input[name=autor]").type("J.R.R. Tolkien");
      cy.get("input[name=ano_publicacao]").type("1954");
      cy.get("select[name=genero]").select("Fantasia");
      cy.get("input[name=preco]").type("99.90");
  
      // Clicar em salvar
      cy.contains("Salvar").click();
  
      // Verifica se redirecionou para a lista de livros
      cy.url().should('include', '/livros');
  
      // Verifica se o livro aparece na lista
      cy.contains("O Senhor dos Anéis").should("be.visible");
    });
  
  });
  