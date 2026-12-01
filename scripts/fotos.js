const restauranteId = new URLSearchParams(window.location.search).get('restaurante');

if (restauranteId) {
    fetch('api/restaurantes.php')
        .then(resposta => {
            if (!resposta.ok) throw new Error('Erro ao carregar as fotos.');
            return resposta.json();
        })
        .then(restaurantes => {
            const id = restauranteId.replace('restaurante-', '');
            const restaurante = restaurantes.find(item => String(item.id) === id);
            const galeria = document.querySelector('#galeria-fotos');

            if (!restaurante) {
                galeria.textContent = 'Restaurante não encontrado.';
                return;
            }

            document.querySelector('h1').textContent = `Fotos — ${restaurante.nome}`;
            galeria.replaceChildren();

            if (restaurante.imagem_capa) {
                const imagem = document.createElement('img');
                imagem.className = 'foto-item';
                imagem.src = restaurante.imagem_capa;
                imagem.alt = `Foto principal de ${restaurante.nome}`;
                galeria.appendChild(imagem);
            } else {
                galeria.textContent = 'Este restaurante ainda não adicionou fotos.';
                galeria.classList.add('galeria-vazia');
            }
        })
        .catch(erro => {
            console.log(erro);
            mostrarToast('Não foi possível carregar as fotos.', 'erro');
        });
}
