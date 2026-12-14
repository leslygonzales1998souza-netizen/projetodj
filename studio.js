document.addEventListener("DOMContentLoaded", () => {
  // 1. ROLAGEM SUAVE PARA OS LINKS DO MENU E BOTÕES INTERNOS
  const linksInternos = document.querySelectorAll('a[href^="#"]');

  linksInternos.forEach((link) => {
    link.addEventListener("click", (evento) => {
      const destinoId = link.getAttribute("href");
      const alvo = document.querySelector(destinoId);

      if (alvo) {
        evento.preventDefault();
        const alturaMenu = 85; // Espaço para o menu fixo não cobrir o título
        const posicaoAlvo = alvo.getBoundingClientRect().top + window.scrollY - alturaMenu;

        window.scrollTo({
          top: posicaoAlvo,
          behavior: "smooth",
        });
      }
    });
  });

  // 2. EVITAR QUE DUAS MÚSICAS OU VÍDEOS TOQUEM AO MESMO TEMPO
  const midias = document.querySelectorAll("audio, video");

  midias.forEach((midiaAtual) => {
    // Quando der Play em alguma faixa ou vídeo
    midiaAtual.addEventListener("play", () => {
      midias.forEach((outraMidia) => {
        if (outraMidia !== midiaAtual && !outraMidia.paused) {
          outraMidia.pause();
        }
      });

      // Destaca o card que está tocando no momento
      const cardAtual = midiaAtual.closest(".card");
      if (cardAtual) {
        cardAtual.style.borderColor = "var(--accent)";
        cardAtual.style.boxShadow = "0 0 20px rgba(0, 255, 102, 0.2)";
      }
    });

    // Quando pausar ou terminar, remove o destaque do card
    const removerDestaque = () => {
      const cardAtual = midiaAtual.closest(".card");
      if (cardAtual) {
        cardAtual.style.borderColor = "";
        cardAtual.style.boxShadow = "";
      }
    };

    midiaAtual.addEventListener("pause", removerDestaque);
    midiaAtual.addEventListener("ended", removerDestaque);
  });
});
