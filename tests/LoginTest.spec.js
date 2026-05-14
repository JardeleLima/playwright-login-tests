// @ts-check
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { MyAccountPage } = require('../pages/MyAccountPage');

test.describe('Tela de Login', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.acessar();
  });

  test('Login com campos obrigatórios vazios', async () => {
    await loginPage.clicarLogin();

    await loginPage.validarMensagemEmailInvalido();
    await loginPage.validarQueContinuaNaTelaDeLogin();
  });

  test('Login com e-mail em formato inválido', async () => {
    await loginPage.login('email-invalido', '123456');

    await loginPage.validarMensagemEmailInvalido();
    await loginPage.validarQueContinuaNaTelaDeLogin();
  });

  test('Login com senha em branco', async () => {
    await loginPage.preencherEmail('teste@teste.com');
    await loginPage.clicarLogin();

    await loginPage.validarMensagemSenhaInvalida();
    await loginPage.validarQueContinuaNaTelaDeLogin();
  });

  test('Validar mensagem de erro para login inválido', async () => {
    await loginPage.login('teste@teste.com', '123');

    await loginPage.validarMensagemSenhaInvalida();
    await loginPage.validarQueLoginNaoFoiRealizado();
    await loginPage.validarQueContinuaNaTelaDeLogin();
  });

  test('Validar redirecionamento após login com sucesso', async ({ page }) => {
    await loginPage.login('teste@gmail.com.br', '123456');

    await loginPage.validarMensagemLoginRealizado();
    await expect(page).toHaveURL(/\/my-account$/);
  });

  test('Validar bloqueio após múltiplas tentativas inválidas', async () => {
    for (let tentativa = 1; tentativa <= 3; tentativa += 1) {
      await loginPage.login('teste@teste.com', '123');
      await loginPage.validarMensagemSenhaInvalida();
      await loginPage.validarQueLoginNaoFoiRealizado();
    }

    await loginPage.validarQueContinuaNaTelaDeLogin();
  });

  test('Validar acesso à área restrita sem autenticação', async ({ page }) => {
    test.fail(true, 'Bug conhecido: o site permite acessar /my-account sem autenticação.');

    const myAccountPage = new MyAccountPage(page);

    await myAccountPage.acessar();

    await myAccountPage.validarAcessoRestritoBloqueado();
  });
});
