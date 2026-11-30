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

        if (!evento.target || !evento.target.closest) {
            return;
        }

        var link = evento.target.closest('a[href*="wa.me/"]');

        if (!link) {
            return;
        }

        window.registrarEvento("clique_whatsapp", {
            link_url: link.href,
            link_text: (link.textContent || "").trim().slice(0, 100),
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
            ".espaco-cartas .carta"
        );

        if (!todasAsCartas.length) {
            return;
        }


        /* ---------- cria o lightbox ---------- */

        var lightbox = document.createElement("div");

        lightbox.className = "lightbox";

        lightbox.innerHTML =
            '<button class="lightbox-fechar" type="button" aria-label="Fechar imagem">&times;</button>' +
            '<button class="lightbox-anterior" type="button" aria-label="Imagem anterior">&#10094;</button>' +
            '<img class="lightbox-imagem" src="" alt="">' +
            '<button class="lightbox-proxima" type="button" aria-label="Próxima imagem">&#10095;</button>' +
            '<span class="lightbox-contador" aria-hidden="true"></span>';

        document.body.appendChild(lightbox);


        var imagemAmpliada = lightbox.querySelector(".lightbox-imagem");
        var botaoFechar    = lightbox.querySelector(".lightbox-fechar");
        var botaoAnterior  = lightbox.querySelector(".lightbox-anterior");
        var botaoProxima   = lightbox.querySelector(".lightbox-proxima");
        var contador       = lightbox.querySelector(".lightbox-contador");

        var galeria     = Array.prototype.slice.call(todasAsCartas);
        var indiceAtual = 0;


        /* ---------- mostra a imagem ---------- */

        function mostrarImagem() {

            var imagem = galeria[indiceAtual];

            if (!imagem) {
                return;
            }

            imagemAmpliada.src = imagem.src;
            imagemAmpliada.alt = imagem.alt || "";

            contador.textContent = (indiceAtual + 1) + " de " + galeria.length;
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


        /* ---------- abre o lightbox ---------- */

        galeria.forEach(function (imagem, indice) {

            imagem.addEventListener("click", function () {

                indiceAtual = indice;

                mostrarImagem();

                lightbox.classList.add("ativo");
                document.body.classList.add("lightbox-aberto");
            });
        });


        /* ---------- fecha o lightbox ---------- */

        function fecharLightbox() {

            lightbox.classList.remove("ativo");
            document.body.classList.remove("lightbox-aberto");

            imagemAmpliada.src = "";
            imagemAmpliada.alt = "";
            contador.textContent = "";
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

})();