// 1) Criar um vetor com usuários: ID, nome, email, senha e expirado.
const usuarios = [
    {
        id: 1,
        name: 'Maria da Silva',
        email: 'maria@teste.com',
        senha: '123456',
        expirado: true
    },
    {
        id: 2,
        name: 'Ana da Silva',
        email: 'ana@teste.com',
        senha: '654321',
        expirado: false
    }
];

// 2) Crie uma função que recebe dados de login (email e senha) e retorne uma mensagem, conforme regras abaixo:
//      a. 'expirado' igual a true: apresenta mensagem "Credencial expirada. Renove suas credenciais!"
//      b. 'email' incorreto: apresenta mensagem "Credencial incorreta!"
//      c. 'senha' incorreta: apresenta mensagem "Credencial incorreta!"
//      d. 'email' e 'senha' corretos: apresenta mensagem "Login realizado com sucesso!"

export function realizarLogin(email, senha) {
    let usuarioLogando = {}

    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].email == email) {
            usuarioLogando = {
                email: usuarios[i].email,
                senha: usuarios[i].senha,
                expirado: usuarios[i].expirado
            }
        } 
    }

    if (usuarioLogando.expirado == true) {
        return "Credencial expirada. Renove suas credenciais!"
    } else if (usuarioLogando.email != email) {
        return "Credencial incorreta! (email inválido)"
    } else if (usuarioLogando.senha != senha) {
        return "Credencial incorreta! (senha inválida)"
    } else if (usuarioLogando.email == email & usuarioLogando.senha == senha) {
        return "Login realizado com sucesso!"
    }
}
