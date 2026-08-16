/* ==========================================================================
   THALES & MICHELLE — SCRIPT COMPARTILHADO
   Este arquivo é usado por TODAS as páginas do site. Cada bloco só roda
   se os elementos daquela página existirem, então é seguro incluir o
   mesmo script.js em todas elas.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Ano automático no rodapé ---------- */
  const footerYear = document.getElementById("footerYear");
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  /* ---------- Header: fundo sólido ao rolar a página ---------- */
  const header = document.getElementById("header");
  if (header) {
    const aoRolar = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
    };
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
  }

  /* ---------- Menu mobile (abrir/fechar) ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  if (menuToggle && nav) {
    const fecharMenu = () => {
      nav.classList.remove("is-open");
      menuToggle.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
    };

    const alternarMenu = () => {
      const abrindo = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", abrindo);
      menuToggle.classList.toggle("is-open", abrindo);
      menuToggle.setAttribute("aria-expanded", String(abrindo));
      menuToggle.setAttribute("aria-label", abrindo ? "Fechar menu" : "Abrir menu");
    };

    menuToggle.addEventListener("click", alternarMenu);

    // Fecha o menu ao clicar em qualquer link da navegação
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", fecharMenu);
    });

    // Fecha o menu ao pressionar a tecla Esc
    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape") fecharMenu();
    });
  }

  /* ---------- Animação de entrada (fade + subida) ao rolar ---------- */
  const prefereMenosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const elementosReveal = document.querySelectorAll(".reveal");

  if (elementosReveal.length) {
    if (prefereMenosMovimento || !("IntersectionObserver" in window)) {
      // Sem animação: mostra tudo direto
      elementosReveal.forEach((el) => el.classList.add("is-visible"));
    } else {
      const observador = new IntersectionObserver(
        (entradas) => {
          entradas.forEach((entrada, indice) => {
            if (entrada.isIntersecting) {
              // Pequeno atraso entre elementos vizinhos para um efeito escalonado
              setTimeout(() => entrada.target.classList.add("is-visible"), indice * 60);
              observador.unobserve(entrada.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
      );

      elementosReveal.forEach((el) => observador.observe(el));
    }
  }

  /* ---------- Contagem regressiva (apenas na página inicial) ---------- */
  const grade = document.getElementById("countdownGrid");
  if (grade) {
    // TODO(Thales): ajuste a data e o horário reais do casamento aqui
    const dataCasamento = new Date("2027-06-19T16:00:00-04:00").getTime();

    const elDias = document.getElementById("countDays");
    const elHoras = document.getElementById("countHours");
    const elMinutos = document.getElementById("countMinutes");
    const elSegundos = document.getElementById("countSeconds");

    const atualizarContagem = () => {
      const agora = Date.now();
      const restante = dataCasamento - agora;

      if (restante <= 0) {
        grade.innerHTML = '<p class="countdown__fim">Hoje é o nosso grande dia! 🌿</p>';
        clearInterval(intervalo);
        return;
      }

      const dias = Math.floor(restante / (1000 * 60 * 60 * 24));
      const horas = Math.floor((restante / (1000 * 60 * 60)) % 24);
      const minutos = Math.floor((restante / (1000 * 60)) % 60);
      const segundos = Math.floor((restante / 1000) % 60);

      const doisDigitos = (numero) => String(numero).padStart(2, "0");

      elDias.textContent = doisDigitos(dias);
      elHoras.textContent = doisDigitos(horas);
      elMinutos.textContent = doisDigitos(minutos);
      elSegundos.textContent = doisDigitos(segundos);
    };

    atualizarContagem();
    const intervalo = setInterval(atualizarContagem, 1000);
  }

  /* ---------- Formulário de confirmação de presença ---------- */
  const formRSVP = document.getElementById("rsvpForm");
  if (formRSVP) {
    const perguntaComparecer = formRSVP.querySelectorAll('input[name="comparecer"]');
    const campoAcompanhantes = document.getElementById("campoAcompanhantes");

    // Mostra o campo de "acompanhantes" só quando a resposta for "Sim"
    if (perguntaComparecer.length && campoAcompanhantes) {
      perguntaComparecer.forEach((radio) => {
        radio.addEventListener("change", (evento) => {
          campoAcompanhantes.hidden = evento.target.value !== "sim";
        });
      });
    }

    const mensagemEnvio = document.getElementById("rsvpMensagem");

    formRSVP.addEventListener("submit", (evento) => {
      evento.preventDefault();

      // TODO(Thales): este é só um esqueleto — troque este bloco pela
      // integração real (ex.: envio para uma planilha, Formspree, EmailJS,
      // ou uma API própria) antes de publicar o site.
      formRSVP.hidden = true;
      if (mensagemEnvio) {
        mensagemEnvio.hidden = false;
        mensagemEnvio.focus();
      }
    });
  }

  /* ---------- Lista de presentes: copiar chave PIX ---------- */
  const botaoCopiarPix = document.getElementById("copyPixButton");
  if (botaoCopiarPix) {
    const chavePix = document.getElementById("pixKey");

    botaoCopiarPix.addEventListener("click", async () => {
      const texto = chavePix ? chavePix.textContent.trim() : "";
      const textoOriginal = botaoCopiarPix.textContent;

      try {
        await navigator.clipboard.writeText(texto);
        botaoCopiarPix.textContent = "Copiado!";
      } catch (erro) {
        botaoCopiarPix.textContent = "Não foi possível copiar";
      }

      setTimeout(() => {
        botaoCopiarPix.textContent = textoOriginal;
      }, 2000);
    });
  }
});
