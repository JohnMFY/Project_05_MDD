describe('Home page', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should display the MDD home page', () => {
    cy.get('h1').should('contain.text', 'Welcome to MDD');
    cy.get('img[alt="Logo MDD"]').should('be.visible');
    cy.contains('button', 'Commencer').should('be.visible');
  });

  it('should display an alert when clicking the start button', () => {
    const alertStub = cy.stub();

    cy.on('window:alert', alertStub);

    cy.contains('button', 'Commencer').click().then(() => {
      expect(alertStub).to.have.been.calledOnceWith(
        'Commencez par lire le README et à vous de jouer !'
      );
    });
  });
});