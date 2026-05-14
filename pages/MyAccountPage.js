const { expect } = require('@playwright/test');

class MyAccountPage {
  constructor(page) {
    this.page = page;
  }

  async acessar() {
    await this.page.goto('https://www.automationpratice.com.br/my-account', {
      waitUntil: 'domcontentloaded',
    });
  }

  async validarAcessoRestritoBloqueado() {
    await expect(this.page).not.toHaveURL(/\/my-account$/);
  }
}

module.exports = { MyAccountPage };
