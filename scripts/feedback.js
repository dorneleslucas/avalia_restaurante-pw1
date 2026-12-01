const restauranteSelect = document.querySelector('#avaliacao-restaurante');
const nomeInput = document.querySelector('#avaliacao-cliente');
const notaGeral = document.querySelector('#avaliacao-feedback');
const notaAtendimento = document.querySelector('#avaliacao-atendimento');
const notaCusto = document.querySelector('#avaliacao-custo');
const notaComida = document.querySelector('#avaliacao-qualidade');
const comentarioInput = document.querySelector('#avaliacao-comentario');
const btnSalvar = document.querySelector('#botao-salvar-avaliacao');
const listaComentarios = document.querySelector('#lista-comentarios');
const nomesRestaurantes = {
    'sabor-da-casa': 'Sabor da Casa',
    'cantina-da-nonna': 'Cantina da Nonna',
    'verde-grill': 'Verde & Grill',
    'brasa-burger': 'Brasa Burger',
    'bistro-central': 'Bistrô Central'
};

const restauranteSelecionado = new URLSearchParams(window.location.search).get('restaurante');
if (restauranteSelecionado) {
    restauranteSelect.value = restauranteSelecionado;
}

function mostrarAvaliacoes(avaliacoes) {
    listaComentarios.replaceChildren();

    if (avaliacoes.length === 0) {
        const mensagem = document.createElement('p');
        mensagem.textContent = 'Nenhuma avaliação por aqui ainda. Seja a primeira pessoa a compartilhar!';
        listaComentarios.appendChild(mensagem);
        return;
    }

    avaliacoes.forEach(avaliacao => {
        const item = document.createElement('article');
        item.className = 'comentario-item';

        const titulo = document.createElement('strong');
        titulo.textContent = `${nomesRestaurantes[avaliacao.restaurante] || avaliacao.restaurante} — ${avaliacao.nome}`;
        const notas = document.createElement('span');
        notas.className = 'notas';
        notas.textContent = `Nota geral: ${avaliacao.nota_geral}/5`;
        const texto = document.createElement('p');
        texto.className = 'texto';
        texto.textContent = avaliacao.comentario;

        item.append(titulo, notas, texto);
        listaComentarios.appendChild(item);
    });
}

function carregarRestaurantes() {
    return fetch('api/restaurantes.php')
        .then(resposta => {
            if (!resposta.ok) throw new Error('Erro ao carregar restaurantes.');
            return resposta.json();
        })
        .then(restaurantes => {
            restaurantes.forEach(restaurante => {
                const valor = `restaurante-${restaurante.id}`;
                nomesRestaurantes[valor] = restaurante.nome;

                if (!restauranteSelect.querySelector(`option[value="${valor}"]`)) {
                    const opcao = document.createElement('option');
                    opcao.value = valor;
                    opcao.textContent = restaurante.nome;
                    restauranteSelect.appendChild(opcao);
                }
            });

            if (restauranteSelecionado) {
                restauranteSelect.value = restauranteSelecionado;
            }
        });
}

function carregarAvaliacoes() {
    fetch('api/avaliacoes.php')
        .then(resposta => {
            if (!resposta.ok) throw new Error('Não foi possível carregar as avaliações.');
            return resposta.json();
        })
        .then(mostrarAvaliacoes)
        .catch(erro => {
            console.log(erro);
            mostrarToast('Erro ao carregar avaliações.', 'erro');
        });
}

btnSalvar.addEventListener('click', () => {
    if (!restauranteSelect.value || !nomeInput.value.trim() || !notaGeral.value ||
        !notaAtendimento.value || !notaCusto.value || !notaComida.value || !comentarioInput.value.trim()) {
        mostrarToast('Preencha todos os campos para publicar sua avaliação.', 'erro');
        return;
    }

    const avaliacao = {
        restaurante: restauranteSelect.value,
        nome: nomeInput.value.trim(),
        nota_geral: notaGeral.value,
        nota_atendimento: notaAtendimento.value,
        nota_custo: notaCusto.value,
        nota_comida: notaComida.value,
        comentario: comentarioInput.value.trim()
    };

    fetch('api/avaliacoes.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(avaliacao)
    })
        .then(resposta => resposta.json().then(dados => {
            if (!resposta.ok) throw new Error(dados.erro || 'Erro ao publicar avaliação.');
            return dados;
        }))
        .then(() => {
            document.querySelector('.formulario-avaliacao').reset();
            mostrarToast('Avaliação publicada com sucesso!', 'sucesso');
            carregarAvaliacoes();
        })
        .catch(erro => {
            console.log(erro);
            mostrarToast(erro.message || 'Erro ao publicar avaliação.', 'erro');
        });
});

carregarRestaurantes()
    .then(carregarAvaliacoes)
    .catch(erro => {
        console.log(erro);
        carregarAvaliacoes();
    });
