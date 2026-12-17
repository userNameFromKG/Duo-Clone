'use strict';

// эти скрипты уже не я делал

const STEPS = [
  'Привет! Я Duo!',
  'Ответьте на 7 коротких вопросов, и мы начнём первый урок!',
];

const typing_delay = 35;

const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)',
).matches;

function createTypewriter(bubble) {
  const placeholder = bubble.querySelector('.speech-bubble__text--placeholder');
  const typed = bubble.querySelector('.speech-bubble__text--typed');

  let timerId = null;

  const stop = () => clearInterval(timerId);

  const type = (text) => {
    stop();

    placeholder.textContent = text;

    const letters = [...text].map((char) => {
      const letter = document.createElement('span');
      letter.className = 'speech-bubble__letter';
      letter.textContent = char;
      return letter;
    });

    typed.replaceChildren(...letters);

    if (prefersReducedMotion) {
      letters.forEach((letter) =>
        letter.classList.add('speech-bubble__letter--visible'),
      );
      return;
    }

    let index = 0;
    timerId = setInterval(() => {
      letters[index].classList.add('speech-bubble__letter--visible');
      index += 1;
      if (index >= letters.length) stop();
    }, typing_delay);
  };

  return { type };
}

function initOnboarding(root) {
  const bubble = root.querySelector('.speech-bubble');
  const progress = root.querySelector('.progress-bar');
  const progressFill = root.querySelector('.progress-bar__fill');
  const backLink = root.querySelector('.onboarding__back');
  const nextButton = root.querySelector('.onboarding__next');

  const typewriter = createTypewriter(bubble);
  const nextUrl = nextButton.dataset.nextUrl || 'index.html';

  let step = 0;

  const render = () => {
    const percent = Math.round(((step + 1) / (STEPS.length + 1)) * 100);

    progressFill.style.width = `${percent}%`;
    progress.setAttribute('aria-valuenow', String(percent));
    typewriter.type(STEPS[step]);
  };

  nextButton.addEventListener('click', () => {
    if (step < STEPS.length - 1) {
      step += 1;
      render();
    } else {
      window.location.href = nextUrl;
    }
  });

  backLink.addEventListener('click', (event) => {
    if (step > 0) {
      event.preventDefault();
      step -= 1;
      render();
    }
  });

  render();
}

document.addEventListener('DOMContentLoaded', () => {
  const root = document.querySelector('.onboarding');
  if (root) initOnboarding(root);
});
