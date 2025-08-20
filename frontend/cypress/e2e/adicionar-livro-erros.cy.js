describe('Validação de cadastro de livros', () => {

    it('Deve exibir erros quando campos obrigatórios não forem preenchidos', () => {
      cy.visit('http://localhost:5173/livros/novo');
  
      // Tenta enviar o formulário sem preencher nada
      cy.contains("Salvar").click();
  
      cy.get("input[name=titulo]").should('have.value', '');
      cy.get("input[name=autor]").should('have.value', '');
      cy.get("input[name=ano_publicacao]").should('have.value', '');
      cy.get("select[name=genero]").should('have.value', '');
      cy.get("input[name=preco]").should('have.value', '');
    });
  
    it('Deve exibir erro ao preencher preço com valor inválido', () => {
      cy.visit('http://localhost:5173/livros/novo');
  
      cy.get("input[name=titulo]").type("Livro Teste");
      cy.get("input[name=autor]").type("Autor Teste");
      cy.get("input[name=ano_publicacao]").type("2023");
      cy.get("select[name=genero]").select("Romance");
      cy.get("input[name=preco]").type("abc"); // valor inválido
  
      cy.contains("Salvar").click();
  
      cy.get("input[name=preco]").should('have.value', '');
    });
  
  });
  