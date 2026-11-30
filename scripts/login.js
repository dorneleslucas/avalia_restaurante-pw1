const form = document.querySelector('.formulario');
const inputEmail = document.querySelector('input[name="email"]');
const inputPassword = document.querySelector('input[name="senha"]');


form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = inputEmail.value;
    const password = inputPassword.value;

    if (email === "" || password === "") {
        mostrarToast("Preencha todos os campos por favor", "erro");
        return;
    }
    const dados = { email, password };
    enviarLogin(dados); 

});

function enviarLogin(dados) {
    const values = JSON.stringify(dados); // Transformando obj em json

    fetch('http://localhost/avalia_restaurante-pw1/api/login.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: values
    }).then(res => {
        if (!res.ok) {
            throw new Error("Erro" + res.status); 
        }
        return res.json(); // lê a resposta do json_encode() e o valor chega no proximo then
    }).then(respostadoPHP => {
        if(respostadoPHP.mensagem === "Login realizado com sucesso"){ 
            mostrarToast("Login realizado com sucesso!" , "sucesso"); 
            form.reset(); 
            localStorage.setItem('meusDados' , JSON.stringify(respostadoPHP)); 
            window.location.href = "http://localhost/avalia_restaurante-pw1/home.html"; 
        }else{ 
            mostrarToast(respostadoPHP, "erro");
        }
    }).catch(erro =>{
     console.log(`Erro no fetch: ${erro}`); 
     mostrarToast("Erro ao realizar o login" , "erro"); 
    });
}