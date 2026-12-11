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

        var todasAsCartas = document.querySelectorAll(".espaco-cartas .carta");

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

            indiceAtual = indice;

            elementoComFoco = document.activeElement;

            mostrarImagem();

            lightbox.classList.add("ativo");
            document.body.classList.add("lightbox-aberto");

            /* Leva o foco para dentro do diálogo */
            botaoFechar.focus();
        }

        galeria.forEach(function (imagem, indice) {

            /* Torna a foto alcançável por Tab e anuncia a ação */
            imagem.setAttribute("tabindex", "0");
            imagem.setAttribute("role", "button");
            imagem.setAttribute(
                "aria-label",
                "Ampliar foto: " + (imagem.alt || "espaço do Recanto")
            );

            imagem.addEventListener("click", function () {
                abrirNoIndice(indice);
            });

            imagem.addEventListener("keydown", function (evento) {

                if (evento.key === "Enter" || evento.key === " " || evento.key === "Spacebar") {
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
})();