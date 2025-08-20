describe('Testes de interface - Lista de Livros', () => {

    beforeEach(() => {
      // Acessa a lista de livros antes de cada teste
      cy.visit('http://localhost:5173/livros');
    });
  
    it('Visualizar detalhes de um livro', () => {
      // Clica no primeiro botão "Ver"
      cy.get('a').contains('Ver').first().click();
  
      // Verifica se os detalhes estão visíveis
      cy.contains("Autor:").should("be.visible");
      cy.contains("Gênero:").should("be.visible");
      cy.contains("Preço:").should("be.visible");
  
      // Volta para a lista
      cy.get('a').contains('Voltar').click();
      cy.url().should('include', '/livros');
    });
  
    it('Editar um livro existente', () => {
      // Clica no primeiro botão "Editar"
      cy.get('a').contains('Editar').first().click();
  
      // Altera alguns campos
      cy.get("input[name=titulo]").clear().type("Livro Editado");
      cy.get("input[name=preco]").clear().type("55.50");
  
      // Salva as alterações
      cy.contains("Salvar").click();
  
      // Verifica se a alteração aparece na lista
      cy.url().should('include', '/livros');
      cy.contains("Livro Editado").should("be.visible");
    });
  
    it('Excluir um livro', () => {
      // Clica no primeiro botão "Excluir"
      cy.get('button').contains('Excluir').first().click();
  
      // Confirma o alerta
      cy.on('window:confirm', () => true);
  
      // Verifica se o livro sumiu da lista
      cy.contains("Livro Editado").should("not.exist");
    });
  
  });
  