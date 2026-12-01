const form = document.querySelector('.cadastro-layout form');
const dadosSalvos = localStorage.getItem('meusDados');
let usuario = null;

try {
    usuario = dadosSalvos ? JSON.parse(dadosSalvos) : null;
} catch (erro) {
    usuario = null;
}

if (!usuario || usuario.perfil !== 'restaurante') {
    form.style.display = 'none';
    mostrarToast('Esta página é exclusiva para contas de restaurante.', 'erro');
    setTimeout(() => {
        window.location.href = usuario ? 'home.html' : 'login.html';
    }, 1500);
} else {
    form.addEventListener('submit', evento => {
        evento.preventDefault();

        if (!form.reportValidity()) {
            return;
        }

        fetch('api/restaurantes.php', {
            method: 'POST',
            body: new FormData(form)
        })
            .then(resposta => resposta.json().then(retorno => {
                if (!resposta.ok) throw new Error(retorno.erro || 'Erro ao cadastrar restaurante.');
                return retorno;
            }))
            .then(() => {
                form.reset();
                mostrarToast('Restaurante cadastrado com sucesso!', 'sucesso');
            })
            .catch(erro => {
                console.log(erro);
                mostrarToast(erro.message || 'Erro ao cadastrar restaurante.', 'erro');
            });
    });
}
