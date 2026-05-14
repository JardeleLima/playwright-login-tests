const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('#user');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.getByRole('button', { name: /login/i });
    this.loginSuccessMessage = page.getByText('Login realizado');
    this.invalidEmailMessage = page.getByText('E-mail inválido.');
    this.invalidPasswordMessage = page.getByText('Senha inválida.');
  }

  async acessar() {
    await this.page.goto('https://www.automationpratice.com.br/login', {
      waitUntil: 'domcontentloaded',
    });
  }

  async preencherEmail(email) {
    await this.emailInput.fill(email);
  }

  async preencherSenha(senha) {
    await this.passwordInput.fill(senha);
  }

  async clicarLogin() {
    await this.loginButton.click();
  }

  async login(email, senha) {
    await this.preencherEmail(email);
    await this.preencherSenha(senha);
    await this.clicarLogin();
  }

  async validarMensagemLoginRealizado() {
    await expect(this.loginSuccessMessage).toBeVisible();
  }

  async validarMensagemEmailInvalido() {
    await expect(this.invalidEmailMessage).toBeVisible();
  }

  async validarMensagemSenhaInvalida() {
    await expect(this.invalidPasswordMessage).toBeVisible();
  }

  async validarQueLoginNaoFoiRealizado() {
    await expect(this.loginSuccessMessage).not.toBeVisible();
  }

  async validarQueContinuaNaTelaDeLogin() {
    await expect(this.page).toHaveURL(/\/login$/);
  }
}

module.exports = { LoginPage };
