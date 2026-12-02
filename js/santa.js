/**
 * Santa Claus Navideño - D'AMBIORIX
 * Hace que Santa cruce la pantalla de vez en cuando.
 */
(function() {
  // Tiempo entre apariciones (en milisegundos)
  // 15 segundos = 15000. Puedes ajustarlo.
  const SANTA_INTERVAL = 15000; 
  
  // Duración del recorrido de Santa (debe coincidir con la animación CSS)
  const TRAVEL_DURATION = 12000; // 12 segundos

  function createSanta() {
    // Evitar múltiples Santas al mismo tiempo
    if (document.getElementById('santa-container')) return;

    const container = document.createElement('div');
    container.id = 'santa-container';
    container.innerHTML = `
      <!-- SVG de Santa con Trineo y Renos -->
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 150" width="200" height="75" class="santa-svg">
        <!-- Reno (simplificado) -->
        <g transform="translate(280, 60)">
          <ellipse cx="20" cy="20" rx="18" ry="12" fill="#8B5A2B"/>
          <circle cx="10" cy="10" r="6" fill="#8B5A2B"/>
          <path d="M5,5 L0,0 M10,5 L12,0 M15,5 L20,0" stroke="#5C3A21" stroke-width="2" fill="none"/>
          <rect x="15" y="30" width="3" height="15" fill="#5C3A21"/>
          <rect x="25" y="30" width="3" height="15" fill="#5C3A21"/>
          <circle cx="12" cy="10" r="1.5" fill="#000"/>
          <circle cx="28" cy="10" r="1.5" fill="#000"/>
          <path d="M30,15 L38,12 L30,18 Z" fill="#FFD700"/> <!-- Nariz brillante -->
        </g>
        
        <!-- Trineo -->
        <path d="M150,100 Q160,120 200,120 L220,120 Q230,120 230,110 L230,100 Z" fill="#A0522D"/>
        <path d="M150,100 Q160,120 200,120 L220,120 Q230,120 230,110" stroke="#5C3A21" stroke-width="2" fill="none"/>
        
        <!-- Santa -->
        <g transform="translate(170, 40)">
          <!-- Saco -->
          <path d="M10,40 Q0,60 20,70 L40,70 Q50,60 40,40 Z" fill="#8B0000"/>
          <!-- Cuerpo -->
          <ellipse cx="25" cy="55" rx="20" ry="25" fill="#E60000"/>
          <!-- Cinturón -->
          <rect x="5" y="55" width="40" height="8" fill="#222"/>
          <rect x="20" y="53" width="10" height="12" fill="#FFD700"/>
          <!-- Cabeza -->
          <circle cx="25" cy="25" r="14" fill="#FFDBAC"/>
          <!-- Barba -->
          <path d="M12,28 Q25,50 38,28 Q30,35 25,35 Q20,35 12,28 Z" fill="#FFFFFF"/>
          <!-- Gorro -->
          <path d="M10,18 Q25,0 40,18 Q35,15 25,15 Q15,15 10,18 Z" fill="#E60000"/>
          <circle cx="25" cy="12" r="3" fill="#FFF"/>
          <!-- Ojos -->
          <circle cx="20" cy="23" r="1.5" fill="#000"/>
          <circle cx="30" cy="23" r="1.5" fill="#000"/>
          <!-- Nariz -->
          <circle cx="25" cy="27" r="2" fill="#FF8C69"/>
          <!-- Brazos saludando -->
          <path d="M45,45 Q55,30 50,25" stroke="#E60000" stroke-width="6" fill="none" stroke-linecap="round"/>
          <circle cx="50" cy="25" r="3" fill="#FFDBAC"/>
        </g>
        
        <!-- Estelas / Mecha -->
        <path d="M100,70 Q120,60 140,70" stroke="#FFF" stroke-width="2" fill="none" opacity="0.5"/>
        <path d="M100,85 Q120,75 140,85" stroke="#FFF" stroke-width="2" fill="none" opacity="0.4"/>
      </svg>
    `;
    document.body.appendChild(container);

    // Remover después de la animación
    setTimeout(() => {
      if (container.parentNode) {
        container.parentNode.removeChild(container);
      }
    }, TRAVEL_DURATION + 1000);
  }

  // Iniciar el ciclo
  function startSanta() {
    createSanta();
    setInterval(createSanta, SANTA_INTERVAL + TRAVEL_DURATION);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      // Primera aparición después de 3 segundos (para que el usuario vea el menú primero)
      setTimeout(startSanta, 3000);
    });
  } else {
    setTimeout(startSanta, 3000);
  }
})();