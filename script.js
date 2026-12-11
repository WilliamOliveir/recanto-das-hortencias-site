/* =========================================================
   SÍTIO RECANTO DAS HORTÊNCIAS — script.js
   Usado em todas as páginas do site.
   ========================================================= */

(function () {
    "use strict";

    /* =====================================================
       GA4 — função central de rastreamento
       ===================================================== */

    window.registrarEvento = function (nome, parametros) {
        if (typeof gtag !== "function") {
            return;
        }
        gtag("event", nome, parametros || {});
    };

    /* =====================================================
       RASTREAMENTO DE CLIQUES NO WHATSAPP
       Delegado no documento para funcionar também nos links
       criados depois do carregamento.
       ===================================================== */

    document.addEventListener("click", function (evento) {

        var alvo = evento.target;

        if (!alvo || !alvo.closest) {
            return;
        }

        var link = alvo.closest('a[href*="wa.me/"]');

        if (!link) {
            return;
        }

        var texto = (link.getAttribute("aria-label") || link.textContent || "")
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, 100);

        window.registrarEvento("clique_whatsapp", {
            link_url: link.href,
            link_text: texto,
            page_location: window.location.href
        });
    });

    /* =====================================================
       LIGHTBOX DAS FOTOS

       Todas as fotos da galeria formam um álbum único.
       Ao abrir qualquer imagem, a navegação percorre a
       galeria inteira, na ordem em que aparece na página.
       ===================================================== */

    function iniciarLightbox() {

        var todasAsCartas = document.querySelectorAll(
            ".espaco-cartas .carta, .galeria-foto img"
        );

        if (!todasAsCartas.length) {
            return;
        }

        /* Guarda contra inicialização dupla */
        if (document.querySelector(".lightbox")) {
            return;
        }

        var galeria = Array.prototype.slice.call(todasAsCartas);
        var indiceAtual = 0;
        var elementoComFoco = null;


        /* ---------- cria o lightbox ---------- */

        var lightbox = document.createElement("div");

        lightbox.className = "lightbox";
        lightbox.setAttribute("role", "dialog");
        lightbox.setAttribute("aria-modal", "true");
        lightbox.setAttribute("aria-label", "Galeria de fotos do Recanto");

        lightbox.innerHTML =
            '<button class="lightbox-fechar" type="button" aria-label="Fechar galeria">&times;</button>' +
            '<button class="lightbox-anterior" type="button" aria-label="Imagem anterior">&#10094;</button>' +
            '<img class="lightbox-imagem" src="" alt="">' +
            '<button class="lightbox-proxima" type="button" aria-label="Próxima imagem">&#10095;</button>' +
            '<span class="lightbox-contador" aria-live="polite"></span>';

        document.body.appendChild(lightbox);


        var imagemAmpliada = lightbox.querySelector(".lightbox-imagem");
        var botaoFechar = lightbox.querySelector(".lightbox-fechar");
        var botaoAnterior = lightbox.querySelector(".lightbox-anterior");
        var botaoProxima = lightbox.querySelector(".lightbox-proxima");
        var contador = lightbox.querySelector(".lightbox-contador");


        /* ---------- mostra a imagem ---------- */

        function mostrarImagem() {

            var imagem = galeria[indiceAtual];

            if (!imagem) {
                return;
            }

            imagemAmpliada.src = imagem.src;
            imagemAmpliada.alt = imagem.alt || "";

            contador.textContent = "Foto " + (indiceAtual + 1) + " de " + galeria.length;
        }


        /* ---------- navegação ---------- */

        function imagemAnterior() {

            indiceAtual--;

            if (indiceAtual < 0) {
                indiceAtual = galeria.length - 1;
            }

            mostrarImagem();
        }


        function proximaImagem() {

            indiceAtual++;

            if (indiceAtual >= galeria.length) {
                indiceAtual = 0;
            }

            mostrarImagem();
        }


        /* ---------- acesso pelo teclado e pelo clique ---------- */

        function abrirNoIndice(indice) {

    var imagemSelecionada = todasAsCartas[indice];

    galeria = Array.from(todasAsCartas).filter(function (imagem) {

        return !imagem.closest(".galeria-grupo[hidden]");

    });

    indiceAtual = galeria.indexOf(imagemSelecionada);

    if (indiceAtual === -1) {
        return;
    }

    elementoComFoco = document.activeElement;

            mostrarImagem();

            lightbox.classList.add("ativo");
            document.body.classList.add("lightbox-aberto");

            /* Leva o foco para dentro do diálogo */
            botaoFechar.focus();
        }

        /* Torna a foto alcançável por Tab e anuncia a ação */
           
        todasAsCartas.forEach(function (imagem, indice) {

            var link = imagem.closest("a.galeria-foto");
            var acionador = link || imagem;

            if (!link) {
                acionador.setAttribute("tabindex", "0");
                acionador.setAttribute("role", "button");
            }

            acionador.setAttribute(
                "aria-label",
                "Ampliar foto: " + (imagem.alt || "espaço do Recanto")
            );

            acionador.setAttribute("aria-haspopup", "dialog");

            acionador.addEventListener("click", function (evento) {

                evento.preventDefault();

                abrirNoIndice(indice);
            });
            acionador.addEventListener("keydown", function (evento) {

                if (
                    evento.key === "Enter" ||
                    evento.key === " " ||
                    evento.key === "Spacebar"
                ) {
                    evento.preventDefault();
                    abrirNoIndice(indice);
                }
            });
        });
        /* ---------- fecha o lightbox ---------- */

        function fecharLightbox() {

            lightbox.classList.remove("ativo");
            document.body.classList.remove("lightbox-aberto");

            imagemAmpliada.src = "";
            imagemAmpliada.alt = "";
            contador.textContent = "";

            /* Devolve o foco para a foto de onde saiu */
            if (elementoComFoco && typeof elementoComFoco.focus === "function") {
                elementoComFoco.focus();
            }
        }


        /* ---------- botões ---------- */

        botaoAnterior.addEventListener("click", function (evento) {
            evento.stopPropagation();
            imagemAnterior();
        });

        botaoProxima.addEventListener("click", function (evento) {
            evento.stopPropagation();
            proximaImagem();
        });

        botaoFechar.addEventListener("click", function (evento) {
            evento.stopPropagation();
            fecharLightbox();
        });


        /* ---------- clique fora da imagem ---------- */

        lightbox.addEventListener("click", function (evento) {

            if (evento.target === lightbox) {
                fecharLightbox();
            }
        });


        /* ---------- teclado ---------- */

        document.addEventListener("keydown", function (evento) {

            if (!lightbox.classList.contains("ativo")) {
                return;
            }

            if (evento.key === "Escape") {
                fecharLightbox();
            }

            if (evento.key === "ArrowLeft") {
                imagemAnterior();
            }

            if (evento.key === "ArrowRight") {
                proximaImagem();
            }
        });
    }


    /* =====================================================
       INICIALIZAÇÃO
       ===================================================== */

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciarLightbox);
    } else {
        iniciarLightbox();
    }
    /* Controle de fechamento do menu mobile */

document.addEventListener('DOMContentLoaded', function () {
    const menuCheck = document.getElementById('menu-abrir');
    const menuPrincipal = document.getElementById('menu-principal');
    const menuBotao = document.querySelector('.menu-botao');

    if (!menuCheck || !menuPrincipal || !menuBotao) return;

    // Fecha ao selecionar uma opção do menu
    menuPrincipal.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            menuCheck.checked = false;
        });
    });

    // Fecha ao clicar fora do menu
    document.addEventListener('pointerdown', function (event) {
        if (
            menuCheck.checked &&
            !menuPrincipal.contains(event.target) &&
            !menuBotao.contains(event.target) &&
            event.target !== menuCheck
        ) {
            menuCheck.checked = false;
        }
    });

    // Fecha ao pressionar Esc
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && menuCheck.checked) {
            menuCheck.checked = false;
            menuCheck.focus();
        }
    });
});

/* =========================================================
   CARROSSEL SAZONAL INFINITO
   Versão 2.1
   ========================================================= */

(() => {

    "use strict";

    function inicializarCarrosselSazonal() {

        const secao = document.querySelector(".datas-especiais");

        if (!secao) return;

        const trilho = secao.querySelector(".banners-sazonais");
        const anterior = secao.querySelector(".carrossel-anterior");
        const proximo = secao.querySelector(".carrossel-proximo");
        const indicadores = secao.querySelector(".carrossel-indicadores");
        const pausa = secao.querySelector(".carrossel-pausa");

        if (!trilho || !anterior || !proximo ||
            !indicadores || !pausa) return;

        if (trilho.dataset.inicializado === "true") return;

        const originais = Array.from(
            trilho.querySelectorAll(".banner-sazonal")
        );

        const total = originais.length;

        if (total < 2) return;

        trilho.dataset.inicializado = "true";

        const INTERVALO = 5000;

        const movimentoReduzido = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        let pausado = movimentoReduzido.matches;
        let mouseSobre = false;
        let focoInterno = false;
        let interagindo = false;
        let visivel = true;
        let temporizador = null;
        let fimRolagem = null;
        let indiceAtual = 0;
        let reposicionando = false;

        /* 1. Criar cópias nas extremidades */

        function criarCopia(banner, indice) {

            const copia = banner.cloneNode(true);

            copia.dataset.indice = String(indice);
            copia.dataset.clone = "true";

            copia.setAttribute("aria-hidden", "true");
            copia.setAttribute("tabindex", "-1");

            return copia;
        }

        const copiasAntes = document.createDocumentFragment();
        const copiasDepois = document.createDocumentFragment();

        originais.forEach((banner, indice) => {

            banner.dataset.indice = String(indice);

            copiasAntes.appendChild(
                criarCopia(banner, indice)
            );

            copiasDepois.appendChild(
                criarCopia(banner, indice)
            );

        });

        trilho.prepend(copiasAntes);
        trilho.append(copiasDepois);

        const banners = Array.from(trilho.children);

        /* 2. Identificar posições */

        function posicaoDoBanner(banner) {

            return banner.getBoundingClientRect().left
                - trilho.getBoundingClientRect().left
                + trilho.scrollLeft
                - trilho.clientLeft;
        }

        function obterPosicaoAtual() {

            let maisProximo = 0;
            let menorDistancia = Infinity;

            banners.forEach((banner, indice) => {

                const distancia = Math.abs(
                    posicaoDoBanner(banner) - trilho.scrollLeft
                );

                if (distancia < menorDistancia) {

                    menorDistancia = distancia;
                    maisProximo = indice;

                }

            });

            return maisProximo;
        }

        function irPara(posicao, animar = true) {

            const banner = banners[posicao];

            if (!banner) return;

            trilho.scrollTo({
                left: posicaoDoBanner(banner),
                behavior: animar && !movimentoReduzido.matches
                    ? "smooth"
                    : "instant"
            });

        }

        /* 3. Indicadores de navegação */

        indicadores.replaceChildren();

        const botoes = originais.map((banner, indice) => {

            const botao = document.createElement("button");

            const titulo = banner.querySelector("h3");

            botao.type = "button";
            botao.className = "carrossel-indicador";

            botao.setAttribute(
                "aria-label",
                `Exibir ${titulo ? titulo.textContent : indice + 1}`
            );

            botao.addEventListener("click", () => {

                normalizarPosicao();

                irPara(total + indice);

                reiniciarAutomatico();

            });

            indicadores.appendChild(botao);

            return botao;

        });

        function atualizarIndicadores(indice) {

            indiceAtual = indice;

            botoes.forEach((botao, i) => {

                const ativo = i === indice;

                botao.classList.toggle("ativo", ativo);

                if (ativo) {

                    botao.setAttribute("aria-current", "true");

                } else {

                    botao.removeAttribute("aria-current");

                }

            });

        }

        /* 4. Normalizar o movimento infinito */

        function normalizarPosicao() {

            const posicao = obterPosicaoAtual();

            const indice = Number(
                banners[posicao].dataset.indice
            );

            if (posicao < total || posicao >= total * 2) {

                reposicionando = true;

                irPara(total + indice, false);

                reposicionando = false;

            }

            atualizarIndicadores(indice);

        }

        /* 5. Avançar e retroceder */

        function movimentar(direcao) {

            normalizarPosicao();

            const posicao = obterPosicaoAtual();

            irPara(posicao + direcao);

        }

        anterior.addEventListener("click", () => {

            movimentar(-1);

            reiniciarAutomatico();

        });

        proximo.addEventListener("click", () => {

            movimentar(1);

            reiniciarAutomatico();

        });

        /* 6. Detectar o final da rolagem */

        trilho.addEventListener("scroll", () => {

            if (reposicionando) return;

            clearTimeout(fimRolagem);

            const posicao = obterPosicaoAtual();

            atualizarIndicadores(
                Number(banners[posicao].dataset.indice)
            );

            fimRolagem = setTimeout(() => {

                if (!interagindo) {

                    normalizarPosicao();

                }

            }, 180);

        }, { passive: true });

        /* 7. Reprodução automática */

        function pararAutomatico() {

            clearInterval(temporizador);

            temporizador = null;

        }

        function iniciarAutomatico() {

            pararAutomatico();

            if (
                pausado ||
                mouseSobre ||
                focoInterno ||
                interagindo ||
                !visivel ||
                document.hidden ||
                movimentoReduzido.matches
            ) return;

            temporizador = setInterval(() => {

                movimentar(1);

            }, INTERVALO);

        }

        function reiniciarAutomatico() {

            pararAutomatico();

            iniciarAutomatico();

        }

        /* 8. Botão de pausa */

        function atualizarBotaoPausa() {

            pausa.textContent = pausado
                ? "Reproduzir"
                : "Pausar";

            pausa.setAttribute(
                "aria-label",
                pausado
                    ? "Iniciar reprodução automática"
                    : "Pausar reprodução automática"
            );

        }

        pausa.addEventListener("click", () => {

            pausado = !pausado;

            atualizarBotaoPausa();

            reiniciarAutomatico();

        });

        /* 9. Pausar durante a interação */

        secao.addEventListener("mouseenter", () => {

            mouseSobre = true;

            pararAutomatico();

        });

        secao.addEventListener("mouseleave", () => {

            mouseSobre = false;

            iniciarAutomatico();

        });

        secao.addEventListener("focusin", () => {

            focoInterno = true;

            pararAutomatico();

        });

        secao.addEventListener("focusout", evento => {

            if (!secao.contains(evento.relatedTarget)) {

                focoInterno = false;

                iniciarAutomatico();

            }

        });

        trilho.addEventListener("pointerdown", () => {

            interagindo = true;

            pararAutomatico();

        });

        function finalizarInteracao() {

            if (!interagindo) return;

            interagindo = false;

            clearTimeout(fimRolagem);

            fimRolagem = setTimeout(() => {

                normalizarPosicao();

                iniciarAutomatico();

            }, 250);

        }

        window.addEventListener(
            "pointerup",
            finalizarInteracao
        );

        window.addEventListener(
            "pointercancel",
            finalizarInteracao
        );

        /* 10. Navegação pelo teclado */

        trilho.addEventListener("keydown", evento => {

            if (evento.key === "ArrowRight") {

                evento.preventDefault();

                movimentar(1);

            }

            if (evento.key === "ArrowLeft") {

                evento.preventDefault();

                movimentar(-1);

            }

        });

        /* 11. Visibilidade e desempenho */

        document.addEventListener(
            "visibilitychange",
            reiniciarAutomatico
        );

        if ("IntersectionObserver" in window) {

            const observador = new IntersectionObserver(
                entradas => {

                    visivel = entradas[0].isIntersecting;

                    reiniciarAutomatico();

                },
                { threshold: 0.15 }
            );

            observador.observe(trilho);

        }

        /* 12. Ajuste após redimensionamento */

        let ajusteTela;

        window.addEventListener("resize", () => {

            clearTimeout(ajusteTela);

            ajusteTela = setTimeout(() => {

                irPara(total + indiceAtual, false);

            }, 150);

        });

        movimentoReduzido.addEventListener("change", () => {

            pausado = movimentoReduzido.matches;

            atualizarBotaoPausa();

            reiniciarAutomatico();

        });

        /* 13. Inicialização */

        atualizarBotaoPausa();

        if (movimentoReduzido.matches) {

            pausa.disabled = true;

        }

        movimentoReduzido.addEventListener("change", () => {

            pausa.disabled = movimentoReduzido.matches;

        });

        requestAnimationFrame(() => {

            irPara(total, false);

            atualizarIndicadores(0);

            iniciarAutomatico();

        });

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            inicializarCarrosselSazonal
        );

    } else {

        inicializarCarrosselSazonal();

    }

})();

/* =========================================================
   GALERIA — FILTROS POR AMBIENTE
   Versão 2.1
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const filtros = document.querySelectorAll(".galeria-filtro");
    const grupos = document.querySelectorAll(".galeria-grupo");

    // Executa somente na página da galeria.
    if (!filtros.length || !grupos.length) {
        return;
    }

    filtros.forEach(function (botao) {

        botao.addEventListener("click", function () {

            const categoria = botao.dataset.filtro;

            // Atualiza o filtro selecionado.
            filtros.forEach(function (filtro) {

                filtro.classList.remove("ativo");
                filtro.setAttribute("aria-pressed", "false");

            });

            botao.classList.add("ativo");
            botao.setAttribute("aria-pressed", "true");

            // Exibe somente os ambientes correspondentes.
            grupos.forEach(function (grupo) {

                const exibir =
                    categoria === "todas" ||
                    grupo.dataset.categoria === categoria;

                grupo.hidden = !exibir;

            });

        });

    });

});

})();