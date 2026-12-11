
document.addEventListener("DOMContentLoaded", function () {
  // Año automático del pie de página
  const anio = document.getElementById("anio");
  if (anio) {
    anio.textContent = new Date().getFullYear();
  }

  // Reproductor de audio KIGEN
  const botonAudio = document.getElementById("boton-audio");
  const audio = document.getElementById("audio-kigen");
  const textoAudio = document.getElementById("texto-audio");
  const iconoAudio = document.getElementById("icono-audio");

  if (botonAudio && audio) {
    botonAudio.addEventListener("click", async function () {
      if (audio.paused) {
        try {
          await audio.play();
        } catch (error) {
          alert("No se ha podido reproducir el audio. Comprueba que media/audio-kigen.mp3 existe.");
          console.error("Error de audio:", error);
        }
      } else {
        audio.pause();
      }
    });

    audio.addEventListener("play", function () {
      textoAudio.textContent = "PAUSAR KIGEN";
      iconoAudio.textContent = "Ⅱ";
    });

    function reiniciarBotonAudio() {
      textoAudio.textContent = "ESCUCHAR KIGEN";
      iconoAudio.textContent = "▶";
    }

    audio.addEventListener("pause", reiniciarBotonAudio);
    audio.addEventListener("ended", reiniciarBotonAudio);
    audio.addEventListener("error", function () {
      console.error("No se encuentra media/audio-kigen.mp3");
    });
  }

  // Carrusel de imágenes y vídeo
  const carrete = document.getElementById("carrete");
  const anterior = document.getElementById("carrete-anterior");
  const siguiente = document.getElementById("carrete-siguiente");

  if (carrete && anterior && siguiente) {
    siguiente.addEventListener("click", function () {
      carrete.scrollBy({
        left: carrete.clientWidth * 0.8,
        behavior: "smooth"
      });
    });

    anterior.addEventListener("click", function () {
      carrete.scrollBy({
        left: -carrete.clientWidth * 0.8,
        behavior: "smooth"
      });
    });
  }

  // Animación de aparición al desplazarse
  const elementos = document.querySelectorAll(".revelar");

  if ("IntersectionObserver" in window &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observador = new IntersectionObserver(function (entradas, observer) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observer.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12 });

    elementos.forEach(function (elemento) {
      observador.observe(elemento);
    });
  } else {
    elementos.forEach(function (elemento) {
      elemento.classList.add("visible");
    });
  }
});
