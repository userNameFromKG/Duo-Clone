'use strict';

function initHeader() {
  const header = document.querySelector('.header');
  const heroActions = document.querySelector('.hero__actions');

  if (!header || !heroActions) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      const isHidden =
        !entry.isIntersecting && entry.boundingClientRect.top < 0;
      header.classList.toggle('header--scrolled', isHidden);
    },
    { rootMargin: '-70px 0px 0px 0px' },
  );

  observer.observe(heroActions);
}

// эту функцию писал не я а Claude
function initCarousel(carousel) {
  const viewport = carousel.querySelector('.carousel__viewport');
  const track = carousel.querySelector('.carousel__track');
  const prevButton = carousel.querySelector('.carousel__arrow--prev');
  const nextButton = carousel.querySelector('.carousel__arrow--next');

  let offset = 0;

  const getMaxOffset = () =>
    Math.max(0, track.scrollWidth - viewport.clientWidth);

  const render = () => {
    offset = Math.min(Math.max(offset, 0), getMaxOffset());
    track.style.transform = `translateX(${-offset}px)`;
    prevButton.disabled = offset <= 0;
    nextButton.disabled = offset >= getMaxOffset();
  };

  const move = (direction) => {
    const items = [...track.children];
    const target = offset + direction * viewport.clientWidth;

    if (direction > 0) {
      const item = items.find((el) => el.offsetLeft + el.offsetWidth > target);
      offset = item ? item.offsetLeft : target;
    } else {
      const item = items.find((el) => el.offsetLeft >= target);
      offset = item ? item.offsetLeft : 0;
    }

    render();
  };

  prevButton.addEventListener('click', () => move(-1));
  nextButton.addEventListener('click', () => move(1));
  window.addEventListener('resize', render);

  render();
}

function initTintedBackground() {
  const background = document.querySelector('.tinted-area__background');
  const trigger = document.querySelector('.anywhere');

  if (!background || !trigger) return;

  let isTicking = false;

  const update = () => {
    const { top } = trigger.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    const progress = (viewportHeight - top) / (viewportHeight / 2);
    background.style.opacity = String(Math.min(Math.max(progress, 0), 1));

    isTicking = false;
  };

  const onScroll = () => {
    if (!isTicking) {
      isTicking = true;
      requestAnimationFrame(update);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  update();
}

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  document.querySelectorAll('.carousel').forEach(initCarousel);
  initTintedBackground();
});
