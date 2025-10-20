it('Create a User', () => {
    let body = {
        "id": 1,
        "username": Cypress.env('username'),
        "firstName": "John",
        "lastName": "Steve",
        "email": "John@mailsac.com",
        "password": "123456",
        "phone": "12341234",
        "userstatus": 0
      }
    console.log(body)
    cy.request('POST', '/user', body).as('createUser');
    // adds new Todo item by defining Todo name
    cy.get('@createUser').then(createUser => {
        expect(createUser.status).to.eq(200);
    });
});