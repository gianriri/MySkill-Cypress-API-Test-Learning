describe('Delete User - DELETE', () => {
  it('Should delete user successfully', () => {
    cy.request('DELETE', `/user/${Cypress.env('username')}`).as('deleteUser');
    cy.get('@deleteUser').then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.message).to.eq(Cypress.env('username'));
    });
  });
});
