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

        const dados = {
            nome: form.elements.nome.value.trim(),
            tipo: form.elements.tipo.value,
            valor: form.elements.valor.value,
            telefone: form.elements.telefone.value.trim(),
            descricao: form.elements.descricao.value.trim(),
            endereco: form.elements.endereco.value.trim(),
            horario: form.elements.horario.value.trim(),
            localizacao: form.elements.localizacao.value.trim(),
            site: form.elements.site.value.trim(),
            pratos: form.elements.pratos.value.trim()
        };

        fetch('api/restaurantes.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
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
