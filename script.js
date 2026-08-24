/*
|--------------------------------------------------------------------------
| CARDÁPIO ONLINE
| script.js
|--------------------------------------------------------------------------
| Compatível com:
| - produto.js
| - style.css
| - HTML fornecido
|
| Não utiliza cardapio.json.
|--------------------------------------------------------------------------
*/

(() => {
    'use strict';

    // =====================================================================
    // 1. CONFIGURAÇÕES
    // =====================================================================

    const STORAGE_CARRINHO = 'cardapio_carrinho';
    const STORAGE_ENDERECO = 'cardapio_endereco';

    let carrinho = {};
    let endereco = null;

    // =====================================================================
    // 2. ELEMENTOS DO HTML
    // =====================================================================

    const $ = (id) => document.getElementById(id);

    const elementos = {
        cardapio: $('cardapio'),
        categorias: $('categorias'),

        carrinhoFlutuante: $('carrinhoFlutuante'),
        carrinhoQuantidade: $('carrinhoQuantidade'),
        carrinhoTotal: $('carrinhoTotal'),

        modalCarrinho: $('modalCarrinho'),
        fecharCarrinho: $('fecharCarrinho'),
        continuarComprando: $('continuarComprando'),

        resumoPedido: $('resumoPedido'),
        resumoTotal: $('resumoTotal'),
        finalizarPedido: $('finalizarPedido'),

        abrirEndereco: $('abrirEndereco'),
        modalEndereco: $('modalEndereco'),
        fecharEndereco: $('fecharEndereco'),
        formEndereco: $('formEndereco'),
        cancelarEndereco: $('cancelarEndereco'),

        enderecoSalvo: $('enderecoSalvo'),
        enderecoSalvoTexto: $('enderecoSalvoTexto'),
        editarEndereco: $('editarEndereco'),

        nomeCliente: $('nomeCliente'),
        enderecoRua: $('enderecoRua'),
        enderecoNumero: $('enderecoNumero'),
        enderecoComplemento: $('enderecoComplemento'),

        modalEnderecoObrigatorio: $('modalEnderecoObrigatorio'),
        voltarCarrinhoEndereco: $('voltarCarrinhoEndereco'),
        informarEndereco: $('informarEndereco'),

        toast: $('toast')
    };

    // =====================================================================
    // 3. VERIFICAÇÃO DOS DADOS
    // =====================================================================

    function verificarDados() {
        if (!window.configuracao) {
            throw new Error(
                'produto.js não carregou "configuracao". ' +
                'Verifique se existe "window.configuracao = configuracao;" no final do produto.js.'
            );
        }

        if (!Array.isArray(window.categorias)) {
            throw new Error(
                'produto.js não carregou "categorias". ' +
                'Verifique se existe "window.categorias = categorias;" no final do produto.js.'
            );
        }

        console.log('✓ produto.js carregado corretamente.');
        console.log('✓ Categorias:', window.categorias);
    }

    // =====================================================================
    // 4. UTILIDADES
    // =====================================================================

    function formatarPreco(valor) {
        const numero = Number(valor);

        return (Number.isFinite(numero) ? numero : 0).toLocaleString(
            'pt-BR',
            {
                style: 'currency',
                currency: 'BRL'
            }
        );
    }

    function escaparHTML(texto) {
        if (texto === null || texto === undefined) {
            return '';
        }

        return String(texto)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    function mostrarToast(mensagem) {
        if (!elementos.toast) return;

        elementos.toast.textContent = mensagem;
        elementos.toast.classList.add('visivel');

        clearTimeout(mostrarToast.timer);

        mostrarToast.timer = setTimeout(() => {
            elementos.toast.classList.remove('visivel');
        }, 2500);
    }

    // =====================================================================
    // 5. LOCAL STORAGE
    // =====================================================================

    function carregarDadosSalvos() {
        try {
            const carrinhoSalvo =
                localStorage.getItem(STORAGE_CARRINHO);

            if (carrinhoSalvo) {
                const dados = JSON.parse(carrinhoSalvo);

                if (dados && typeof dados === 'object') {
                    carrinho = dados;
                }
            }
        } catch (erro) {
            console.error(
                'Não foi possível carregar o carrinho:',
                erro
            );

            carrinho = {};
        }

        try {
            const enderecoSalvo =
                localStorage.getItem(STORAGE_ENDERECO);

            if (enderecoSalvo) {
                const dados = JSON.parse(enderecoSalvo);

                if (
                    dados &&
                    dados.nome &&
                    dados.rua &&
                    dados.numero
                ) {
                    endereco = dados;
                }
            }
        } catch (erro) {
            console.error(
                'Não foi possível carregar o endereço:',
                erro
            );

            endereco = null;
        }
    }

    function salvarCarrinho() {
        try {
            localStorage.setItem(
                STORAGE_CARRINHO,
                JSON.stringify(carrinho)
            );
        } catch (erro) {
            console.error(
                'Erro ao salvar carrinho:',
                erro
            );
        }
    }

    function salvarEndereco() {
        try {
            if (endereco) {
                localStorage.setItem(
                    STORAGE_ENDERECO,
                    JSON.stringify(endereco)
                );
            } else {
                localStorage.removeItem(STORAGE_ENDERECO);
            }
        } catch (erro) {
            console.error(
                'Erro ao salvar endereço:',
                erro
            );
        }
    }

    // =====================================================================
    // 6. ENCONTRAR PRODUTO
    // =====================================================================

    function encontrarProduto(id) {
        for (const categoria of window.categorias) {
            if (!Array.isArray(categoria.produtos)) {
                continue;
            }

            const produto = categoria.produtos.find(
                item => String(item.id) === String(id)
            );

            if (produto) {
                return produto;
            }
        }

        return null;
    }

    // =====================================================================
    // 7. HEADER
    // =====================================================================

    function renderizarConfiguracao() {
        const config = window.configuracao;

        const logo = document.querySelector('.logo');
        const descricao = document.querySelector('.descricao');
        const telefone = document.querySelector('.telefone');

        if (logo && config.nomeEstabelecimento) {
            logo.textContent = config.nomeEstabelecimento;
        }

        if (descricao && config.descricao) {
            descricao.textContent = config.descricao;
        }

        if (telefone) {
            if (config.telefone) {
                telefone.innerHTML = `
                    <i class="fa-solid fa-phone"></i>
                    <span>${escaparHTML(config.telefone)}</span>
                `;
            } else {
                telefone.innerHTML = `
                    <i class="fa-brands fa-whatsapp"></i>
                    <span>Faça seu pedido pelo WhatsApp</span>
                `;
            }
        }

        document.title =
            config.nomeEstabelecimento ||
            'Cardápio Online';
    }

    // =====================================================================
    // 8. CATEGORIAS
    // =====================================================================

    function renderizarCategorias() {
        if (!elementos.categorias) return;

        elementos.categorias.innerHTML = '';

        window.categorias.forEach((categoria, index) => {
            if (
                !categoria ||
                !categoria.id ||
                !categoria.nome
            ) {
                return;
            }

            const botao = document.createElement('button');

            botao.type = 'button';
            botao.className = 'btn-categoria';
            botao.dataset.categoria = categoria.id;

            botao.innerHTML = `
                ${
                    categoria.emoji
                        ? `<span>${escaparHTML(categoria.emoji)}</span>`
                        : ''
                }

                ${escaparHTML(categoria.nome)}
            `;

            if (index === 0) {
                botao.classList.add('ativo');
            }

            botao.addEventListener('click', () => {
                const secao = document.getElementById(
                    `categoria-${categoria.id}`
                );

                if (secao) {
                    secao.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }

                document
                    .querySelectorAll('.btn-categoria')
                    .forEach(btn => {
                        btn.classList.remove('ativo');
                    });

                botao.classList.add('ativo');
            });

            elementos.categorias.appendChild(botao);
        });
    }

    // =====================================================================
    // 9. CARDÁPIO
    // =====================================================================

    function renderizarCardapio() {
        if (!elementos.cardapio) return;

        elementos.cardapio.innerHTML = '';

        let possuiProdutos = false;

        window.categorias.forEach(categoria => {
            if (
                !categoria ||
                !Array.isArray(categoria.produtos) ||
                categoria.produtos.length === 0
            ) {
                return;
            }

            possuiProdutos = true;

            const secao =
                document.createElement('section');

            secao.className = 'secao-categoria';
            secao.id = `categoria-${categoria.id}`;

            const titulo =
                document.createElement('h2');

            titulo.className = 'categoria-titulo';

            titulo.innerHTML = `
                ${
                    categoria.emoji
                        ? `<span>${escaparHTML(categoria.emoji)}</span>`
                        : ''
                }

                ${escaparHTML(categoria.nome)}
            `;

            const grid =
                document.createElement('div');

            grid.className = 'produtos-grid';

            categoria.produtos.forEach(produto => {
                grid.appendChild(
                    criarCardProduto(produto)
                );
            });

            secao.appendChild(titulo);
            secao.appendChild(grid);

            elementos.cardapio.appendChild(secao);
        });

        if (!possuiProdutos) {
            elementos.cardapio.innerHTML = `
                <div class="aviso-vazio">
                    <i class="fa-solid fa-utensils"></i>
                    <strong>Nenhum produto disponível.</strong>
                    <span>Volte mais tarde para conferir as novidades.</span>
                </div>
            `;
        }
    }

    // =====================================================================
    // 10. CARD DO PRODUTO
    // =====================================================================

    function criarCardProduto(produto) {
        const quantidade =
            Number(carrinho[produto.id] || 0);

        const card =
            document.createElement('article');

        card.className = 'produto-card';

        let imagemHTML = '';

        if (produto.imagem) {
            imagemHTML = `
                <div class="produto-imagem">
                    <img
                        src="${escaparHTML(produto.imagem)}"
                        alt="${escaparHTML(produto.nome)}"
                        loading="lazy"
                    >
                </div>
            `;
        } else {
            imagemHTML = `
                <div class="produto-imagem sem-imagem">
                    <i class="fa-solid fa-utensils"></i>
                </div>
            `;
        }

        card.innerHTML = `
            ${imagemHTML}

            <div class="produto-conteudo">

                <h3 class="produto-nome">
                    ${escaparHTML(produto.nome)}
                </h3>

                <p class="produto-descricao">
                    ${escaparHTML(produto.descricao || '')}
                </p>

                <div class="produto-footer">

                    <strong class="produto-preco">
                        ${formatarPreco(produto.preco)}
                    </strong>

                    <div
                        class="quantidade-controle"
                        data-produto="${escaparHTML(produto.id)}"
                    >

                        <button
                            type="button"
                            class="btn-diminuir"
                            aria-label="Diminuir quantidade"
                        >
                            −
                        </button>

                        <span class="qtd-numero">
                            ${quantidade}
                        </span>

                        <button
                            type="button"
                            class="btn-aumentar"
                            aria-label="Aumentar quantidade"
                        >
                            +
                        </button>

                    </div>

                </div>

            </div>
        `;

        const btnDiminuir =
            card.querySelector('.btn-diminuir');

        const btnAumentar =
            card.querySelector('.btn-aumentar');

        btnDiminuir.addEventListener('click', evento => {
            evento.stopPropagation();

            alterarQuantidade(
                produto.id,
                -1
            );
        });

        btnAumentar.addEventListener('click', evento => {
            evento.stopPropagation();

            alterarQuantidade(
                produto.id,
                1
            );
        });

        return card;
    }

    // =====================================================================
    // 11. ALTERAR QUANTIDADE
    // =====================================================================

    function alterarQuantidade(id, alteracao) {
        const quantidadeAtual =
            Number(carrinho[id] || 0);

        const novaQuantidade =
            quantidadeAtual + alteracao;

        if (novaQuantidade <= 0) {
            delete carrinho[id];
        } else {
            carrinho[id] = novaQuantidade;
        }

        salvarCarrinho();
        atualizarTudo();

        if (alteracao > 0) {
            mostrarToast('Item adicionado ao carrinho.');
        } else if (
            quantidadeAtual > 0 &&
            novaQuantidade === 0
        ) {
            mostrarToast('Item removido do carrinho.');
        }
    }

    // =====================================================================
    // 12. CÁLCULOS
    // =====================================================================

    function calcularQuantidadeTotal() {
        return Object.values(carrinho).reduce(
            (total, quantidade) => {
                const numero = Number(quantidade);

                if (
                    !Number.isFinite(numero) ||
                    numero <= 0
                ) {
                    return total;
                }

                return total + numero;
            },
            0
        );
    }

    function calcularValorTotal() {
        let total = 0;

        for (const id in carrinho) {
            const quantidade =
                Number(carrinho[id]);

            const produto =
                encontrarProduto(id);

            if (!produto) continue;

            const preco =
                Number(produto.preco);

            if (
                !Number.isFinite(quantidade) ||
                quantidade <= 0 ||
                !Number.isFinite(preco)
            ) {
                continue;
            }

            total += preco * quantidade;
        }

        return Number.isFinite(total)
            ? total
            : 0;
    }

    // =====================================================================
    // 13. ATUALIZAÇÃO DO CARRINHO
    // =====================================================================

    function atualizarCarrinhoFlutuante() {
        const quantidade =
            calcularQuantidadeTotal();

        const total =
            calcularValorTotal();

        if (quantidade === 1) {
            elementos.carrinhoQuantidade.textContent =
                '1 item';
        } else {
            elementos.carrinhoQuantidade.textContent =
                `${quantidade} itens`;
        }

        elementos.carrinhoTotal.textContent =
            formatarPreco(total);

        elementos.carrinhoFlutuante.classList.remove(
            'atualizado'
        );

        void elementos.carrinhoFlutuante.offsetWidth;

        elementos.carrinhoFlutuante.classList.add(
            'atualizado'
        );
    }

    function atualizarCards() {
        window.categorias.forEach(categoria => {
            if (!Array.isArray(categoria.produtos)) {
                return;
            }

            categoria.produtos.forEach(produto => {
                const controle =
                    document.querySelector(
                        `[data-produto="${CSS.escape(String(produto.id))}"]`
                    );

                if (!controle) return;

                const numero =
                    controle.querySelector('.qtd-numero');

                if (numero) {
                    numero.textContent =
                        carrinho[produto.id] || 0;
                }
            });
        });
    }

    function atualizarTudo() {
        atualizarCarrinhoFlutuante();
        atualizarCards();
    }

    // =====================================================================
    // 14. MODAL DO CARRINHO
    // =====================================================================

    function abrirModalCarrinho() {
        renderizarResumoCarrinho();

        elementos.modalCarrinho.classList.add('ativo');

        document.body.style.overflow = 'hidden';
    }

    function fecharModalCarrinho() {
        elementos.modalCarrinho.classList.remove('ativo');

        if (
            !elementos.modalEndereco.classList.contains('ativo') &&
            !elementos.modalEnderecoObrigatorio.classList.contains('ativo')
        ) {
            document.body.style.overflow = '';
        }
    }

    function renderizarResumoCarrinho() {
        elementos.resumoPedido.innerHTML = '';

        const itens =
            Object.entries(carrinho)
                .filter(
                    ([, quantidade]) =>
                        Number(quantidade) > 0
                );

        if (itens.length === 0) {
            elementos.resumoPedido.innerHTML = `
                <div class="aviso-vazio carrinho-vazio">
                    <i class="fa-solid fa-basket-shopping"></i>
                    <strong>Seu carrinho está vazio</strong>
                    <span>Adicione alguns produtos para continuar.</span>
                </div>
            `;

            elementos.resumoTotal.textContent =
                formatarPreco(0);

            return;
        }

        itens.forEach(([id, quantidade]) => {
            const produto =
                encontrarProduto(id);

            if (!produto) return;

            const valor =
                Number(produto.preco) *
                Number(quantidade);

            const item =
                document.createElement('div');

            item.className = 'resumo-item';

            item.innerHTML = `
                <div class="resumo-item-info">
                    <strong class="resumo-item-nome">
                        ${escaparHTML(produto.nome)}
                    </strong>

                    <span class="resumo-item-preco">
                        ${formatarPreco(produto.preco)} cada
                    </span>
                </div>

                <div
                    class="quantidade-controle"
                    data-resumo-produto="${escaparHTML(id)}"
                >

                    <button
                        type="button"
                        class="resumo-diminuir"
                    >
                        −
                    </button>

                    <span class="qtd-numero">
                        ${quantidade}
                    </span>

                    <button
                        type="button"
                        class="resumo-aumentar"
                    >
                        +
                    </button>

                </div>

                <strong class="resumo-item-valor">
                    ${formatarPreco(valor)}
                </strong>
            `;

            item
                .querySelector('.resumo-diminuir')
                .addEventListener('click', () => {
                    alterarQuantidade(id, -1);
                    renderizarResumoCarrinho();
                });

            item
                .querySelector('.resumo-aumentar')
                .addEventListener('click', () => {
                    alterarQuantidade(id, 1);
                    renderizarResumoCarrinho();
                });

            elementos.resumoPedido.appendChild(item);
        });

        elementos.resumoTotal.textContent =
            formatarPreco(calcularValorTotal());
    }

    // =====================================================================
    // 15. ENDEREÇO
    // =====================================================================

    function abrirModalEndereco() {
        preencherFormularioEndereco();

        elementos.modalEndereco.classList.add('ativo');

        document.body.style.overflow = 'hidden';

        setTimeout(() => {
            elementos.nomeCliente.focus();
        }, 100);
    }

    function fecharModalEndereco() {
        elementos.modalEndereco.classList.remove('ativo');

        if (
            !elementos.modalCarrinho.classList.contains('ativo') &&
            !elementos.modalEnderecoObrigatorio.classList.contains('ativo')
        ) {
            document.body.style.overflow = '';
        }
    }

    function preencherFormularioEndereco() {
        if (!endereco) {
            elementos.nomeCliente.value = '';
            elementos.enderecoRua.value = '';
            elementos.enderecoNumero.value = '';
            elementos.enderecoComplemento.value = '';

            elementos.enderecoSalvo.hidden = true;

            return;
        }

        elementos.nomeCliente.value =
            endereco.nome || '';

        elementos.enderecoRua.value =
            endereco.rua || '';

        elementos.enderecoNumero.value =
            endereco.numero || '';

        elementos.enderecoComplemento.value =
            endereco.complemento || '';

        elementos.enderecoSalvo.hidden = false;

        atualizarTextoEndereco();
    }

    function atualizarTextoEndereco() {
        if (!endereco) {
            elementos.enderecoSalvo.hidden = true;
            return;
        }

        let texto =
            `${endereco.rua}, ${endereco.numero}`;

        if (endereco.complemento) {
            texto += ` — ${endereco.complemento}`;
        }

        elementos.enderecoSalvoTexto.textContent =
            `${endereco.nome} • ${texto}`;

        elementos.enderecoSalvo.hidden = false;
    }

    function salvarEnderecoFormulario(evento) {
        evento.preventDefault();

        const nome =
            elementos.nomeCliente.value.trim();

        const rua =
            elementos.enderecoRua.value.trim();

        const numero =
            elementos.enderecoNumero.value.trim();

        const complemento =
            elementos.enderecoComplemento.value.trim();

        if (!nome) {
            mostrarToast('Digite seu nome.');
            elementos.nomeCliente.focus();
            return;
        }

        if (!rua) {
            mostrarToast('Digite o nome da rua.');
            elementos.enderecoRua.focus();
            return;
        }

        if (!numero) {
            mostrarToast(
                'Digite o número da residência.'
            );

            elementos.enderecoNumero.focus();
            return;
        }

        endereco = {
            nome,
            rua,
            numero,
            complemento
        };

        salvarEndereco();
        atualizarTextoEndereco();
        atualizarBotaoEndereco();
        fecharModalEndereco();

        mostrarToast(
            'Endereço salvo com sucesso!'
        );
    }

    function atualizarBotaoEndereco() {
        const botao =
            elementos.abrirEndereco;

        if (!botao) return;

        if (!endereco) {
            botao.hidden = true;
            return;
        }

        botao.hidden = false;

        const span =
            botao.querySelector('span');

        if (span) {
            span.textContent =
                `${endereco.rua}, ${endereco.numero}`;
        }
    }

    // =====================================================================
    // 16. ENDEREÇO OBRIGATÓRIO
    // =====================================================================

    function abrirAvisoEndereco() {
        elementos.modalEnderecoObrigatorio.classList.add(
            'ativo'
        );

        document.body.style.overflow = 'hidden';
    }

    function fecharAvisoEndereco() {
        elementos.modalEnderecoObrigatorio.classList.remove(
            'ativo'
        );

        if (
            !elementos.modalCarrinho.classList.contains('ativo') &&
            !elementos.modalEndereco.classList.contains('ativo')
        ) {
            document.body.style.overflow = '';
        }
    }

    // =====================================================================
    // 17. WHATSAPP
    // =====================================================================

    function finalizarPedido() {
        const quantidade =
            calcularQuantidadeTotal();

        if (quantidade <= 0) {
            mostrarToast(
                'Adicione algum item ao carrinho.'
            );

            return;
        }

        if (!endereco) {
            abrirAvisoEndereco();
            return;
        }

        enviarPedidoWhatsApp();
    }

    function enviarPedidoWhatsApp() {
        const config =
            window.configuracao;

        const itens =
            Object.entries(carrinho)
                .filter(
                    ([, quantidade]) =>
                        Number(quantidade) > 0
                );

        let mensagem =
            `*NOVO PEDIDO - ${config.nomeEstabelecimento}*`;

        mensagem += '\n\n';

        mensagem +=
            `*Cliente:* ${endereco.nome}\n`;

        mensagem +=
            `*Endereço:* ${endereco.rua}, ${endereco.numero}\n`;

        if (endereco.complemento) {
            mensagem +=
                `*Complemento:* ${endereco.complemento}\n`;
        }

        mensagem += '\n';
        mensagem += '*Pedido:*\n';

        itens.forEach(([id, quantidade]) => {
            const produto =
                encontrarProduto(id);

            if (!produto) return;

            const valor =
                Number(produto.preco) *
                Number(quantidade);

            mensagem +=
                `• ${quantidade}x ${produto.nome} — ${formatarPreco(valor)}\n`;
        });

        mensagem += '\n';

        mensagem +=
            `*TOTAL: ${formatarPreco(calcularValorTotal())}*`;

        const numero =
            String(config.whatsapp || '')
                .replace(/\D/g, '');

        if (!numero) {
            mostrarToast(
                'Número do WhatsApp não configurado.'
            );

            console.error(
                'Configure whatsapp em produto.js.'
            );

            return;
        }

        const url =
            `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

        window.open(
            url,
            '_blank',
            'noopener,noreferrer'
        );
    }

    // =====================================================================
    // 18. EVENTOS
    // =====================================================================

    function configurarEventos() {

        // Carrinho
        elementos.carrinhoFlutuante.addEventListener(
            'click',
            abrirModalCarrinho
        );

        elementos.fecharCarrinho.addEventListener(
            'click',
            fecharModalCarrinho
        );

        elementos.continuarComprando.addEventListener(
            'click',
            fecharModalCarrinho
        );

        elementos.modalCarrinho.addEventListener(
            'click',
            evento => {
                if (
                    evento.target ===
                    elementos.modalCarrinho
                ) {
                    fecharModalCarrinho();
                }
            }
        );

        // Endereço
        elementos.abrirEndereco.addEventListener(
            'click',
            abrirModalEndereco
        );

        elementos.fecharEndereco.addEventListener(
            'click',
            fecharModalEndereco
        );

        elementos.cancelarEndereco.addEventListener(
            'click',
            fecharModalEndereco
        );

        elementos.editarEndereco.addEventListener(
            'click',
            () => {
                elementos.enderecoSalvo.hidden = true;
                elementos.nomeCliente.focus();
            }
        );

        elementos.formEndereco.addEventListener(
            'submit',
            salvarEnderecoFormulario
        );

        elementos.modalEndereco.addEventListener(
            'click',
            evento => {
                if (
                    evento.target ===
                    elementos.modalEndereco
                ) {
                    fecharModalEndereco();
                }
            }
        );

        // Aviso de endereço
        elementos.informarEndereco.addEventListener(
            'click',
            () => {
                fecharAvisoEndereco();
                abrirModalEndereco();
            }
        );

        elementos.voltarCarrinhoEndereco.addEventListener(
            'click',
            fecharAvisoEndereco
        );

        elementos.modalEnderecoObrigatorio.addEventListener(
            'click',
            evento => {
                if (
                    evento.target ===
                    elementos.modalEnderecoObrigatorio
                ) {
                    fecharAvisoEndereco();
                }
            }
        );

        // WhatsApp
        elementos.finalizarPedido.addEventListener(
            'click',
            finalizarPedido
        );

        // ESC
        document.addEventListener(
            'keydown',
            evento => {
                if (evento.key !== 'Escape') {
                    return;
                }

                if (
                    elementos.modalEnderecoObrigatorio
                        .classList.contains('ativo')
                ) {
                    fecharAvisoEndereco();
                } else if (
                    elementos.modalEndereco
                        .classList.contains('ativo')
                ) {
                    fecharModalEndereco();
                } else if (
                    elementos.modalCarrinho
                        .classList.contains('ativo')
                ) {
                    fecharModalCarrinho();
                }
            }
        );
    }

    // =====================================================================
    // 19. INICIALIZAÇÃO
    // =====================================================================

    function iniciar() {
        try {
            verificarDados();

            carregarDadosSalvos();

            renderizarConfiguracao();
            renderizarCategorias();
            renderizarCardapio();

            configurarEventos();

            atualizarTudo();
            atualizarBotaoEndereco();

            console.log(
                '✓ Cardápio iniciado com sucesso.'
            );

            console.log(
                '✓ Carrinho:',
                carrinho
            );

            console.log(
                '✓ Endereço:',
                endereco
            );

        } catch (erro) {
            console.error(
                'Erro ao iniciar o cardápio:',
                erro
            );

            if (elementos.cardapio) {
                elementos.cardapio.innerHTML = `
                    <div class="aviso-vazio">
                        <i class="fa-solid fa-triangle-exclamation"></i>

                        <strong>
                            Não foi possível carregar o cardápio.
                        </strong>

                        <span>
                            Verifique o console do navegador.
                        </span>
                    </div>
                `;
            }
        }
    }

    // =====================================================================
    // 20. INICIAR
    // =====================================================================

    if (document.readyState === 'loading') {
        document.addEventListener(
            'DOMContentLoaded',
            iniciar
        );
    } else {
        iniciar();
    }

})();