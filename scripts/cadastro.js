const form = document.querySelector('#formulario-cadastro');
const inputName = document.querySelector('input[name="nome"]');
const inputEmail = document.querySelector('input[name="email"]');
const inputPassword = document.querySelector('input[name="senha"]');
const inputPerfil = document.querySelector('select[name="perfil"]');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = inputName.value;
    const email = inputEmail.value;
    const password = inputPassword.value;
    const perfil = inputPerfil.value;

    const valit = form.reportValidity();
    if (!valit) {
        alert("Preencha corretamente os dados");
        return;
    }
    const verification = validarCadastro(name, email, password, perfil);

    if (!verification) { return; }

    const dados = {name, email, password, perfil}; 

    enviarCadastro(dados); 
});


function validarCadastro(name, email, password, perfil) {
    let flag = true;

    if (!name.trim() || !email.trim() || !password || !perfil.trim()) {
        alert("Preencha todos os campos.");
        flag = false;
    }

    if (name.trim().length < 3) {
        alert("O nome precisa de no minimo 3 letras");
        flag = false;
    }

    if (password.length < 8) {
        alert("A senha precisa de no minimo 8 caracteres");
        flag = false;
    }
    if (password.trim() === "") {
        alert("A senha não pode conter somente espaços em branco");
        flag = false;
    }

    if (perfil !== 'cliente' && perfil !== 'restaurante') {
        alert("Usuario invalido");
        flag = false;
    }

    return flag;
}


function enviarCadastro(dados){ 
  const values = JSON.stringify(dados);

    fetch('http://minhaApi.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: values
    }).then(res => { // res.ok = status entre 200 e 299 
        if (!res.ok) {
            throw new Error(`Erro: ${res.status}`);

            // throw interrompe o fluxo. new Error cria obj com erro
            // throw diferente de return, pois ele procura quem vai lançar o erro'
        }
        return res.json();
    }).then(dados => {
        console.log(dados); 
        // se acontecer um throw esse then não sera usado, vai direto para o catch
    }).catch(erro => {
        console.log(`Erro no fetch: ${erro}`);
    })
}