export const fireConfetti = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const colors = ['#012561', '#64b5d8', '#ffb700', '#ff4d3b'];
  const originX = window.innerWidth / 2;
  const originY = window.innerHeight * 0.6;

  for (let index = 0; index < 60; index += 1) {
    const particle = document.createElement('span');
    const angle = Math.random() * Math.PI * 2;
    const distance = 90 + Math.random() * 220;
    const endX = Math.cos(angle) * distance;
    const endY = Math.sin(angle) * distance - 80;

    particle.setAttribute('aria-hidden', 'true');
    particle.style.position = 'fixed';
    particle.style.left = `${originX}px`;
    particle.style.top = `${originY}px`;
    particle.style.zIndex = '9999';
    particle.style.width = `${5 + Math.random() * 6}px`;
    particle.style.height = `${8 + Math.random() * 8}px`;
    particle.style.backgroundColor = colors[index % colors.length];
    particle.style.pointerEvents = 'none';
    if (typeof particle.animate !== 'function') {
      continue;
    }
    document.body.appendChild(particle);

    const animation = particle.animate(
      [
        { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
        { transform: `translate(${endX}px, ${endY}px) rotate(${Math.random() * 720}deg)`, opacity: 0 },
      ],
      { duration: 1200 + Math.random() * 700, easing: 'cubic-bezier(.12,.72,.26,1)' },
    );

    animation.onfinish = () => particle.remove();
  }
};
