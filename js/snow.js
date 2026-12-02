/**
 * Efecto de Nieve Navideña - D'AMBIORIX
 * Genera copos de nieve animados con CSS y JS puro.
 */
(function() {
  const SNOW_COUNT = 50; // Cantidad de copos. Puedes subirlo a 80 si quieres más.
  let snowContainer = null;

  function createSnowContainer() {
    snowContainer = document.createElement('div');
    snowContainer.id = 'snow-container';
    // Estilos inline para asegurar que cubra todo sin afectar el layout
    Object.assign(snowContainer.style, {
      position: 'fixed',
      top: '0',
      left: '0',
      width: '100vw',
      height: '100vh',
      pointerEvents: 'none',
      zIndex: '9999', // Por encima de todo, pero no bloquea clics
      overflow: 'hidden'
    });
    document.body.appendChild(snowContainer);
  }

  function createSnowflake() {
    const flake = document.createElement('div');
    flake.classList.add('snowflake');
    
    // Tamaño aleatorio entre 3px y 8px
    const size = Math.random() * 5 + 3;
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    
    // Posición horizontal aleatoria
    flake.style.left = `${Math.random() * 100}vw`;
    
    // Duración de caída aleatoria (entre 4s y 10s)
    const duration = Math.random() * 6 + 4;
    flake.style.animationDuration = `${duration}s`;
    
    // Retraso aleatorio para que no empiecen todos a la vez
    flake.style.animationDelay = `${Math.random() * 5}s`;
    
    // Opacidad aleatoria
    flake.style.opacity = Math.random() * 0.5 + 0.4;

    // Balanceo lateral aleatorio
    const sway = Math.random() * 40 - 20; // entre -20px y 20px
    flake.style.setProperty('--sway', `${sway}px`);

    snowContainer.appendChild(flake);
  }

  function initSnow() {
    if (document.getElementById('snow-container')) return;
    createSnowContainer();
    for (let i = 0; i < SNOW_COUNT; i++) {
      createSnowflake();
    }
  }

  // Iniciar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSnow);
  } else {
    initSnow();
  }
})();