import { realizarLogin } from '../src/realizarLogin.js';
import assert from 'node:assert';

describe('Testes de Login', function () {
    it('Validar erro no login: usuário expirado', function () {
        const retornoDaFuncao = realizarLogin('maria@teste.com', '123456');
        assert.equal(retornoDaFuncao, 'Credencial expirada. Renove suas credenciais!');
    });

    it('Validar erro no login: email inválido', function () {
        const retornoDaFuncao = realizarLogin('ana@testes.com', '654321');
        assert.equal(retornoDaFuncao, 'Credencial incorreta! (email inválido)');
    });

    it('Validar erro no login: senha inválida', function () {
        const retornoDaFuncao = realizarLogin('ana@teste.com', '654320');
        assert.equal(retornoDaFuncao, 'Credencial incorreta! (senha inválida)');
    });

    it('Validar sucesso no login', function () {
        const retornoDaFuncao = realizarLogin('ana@teste.com', '654321');
        assert.equal(retornoDaFuncao, 'Login realizado com sucesso!');
    });
});
