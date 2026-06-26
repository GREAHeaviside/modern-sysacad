// ============================================================
// ModernSysacad - FRLR (Facultad Regional La Rioja)
// Autores: adaptación por [tu nombre acá]
// ============================================================
// FRLR tiene dos estructuras HTML distintas:
//   - menualumno.asp → Mobirise v4 + Bootstrap 4 (página propia de FRLR)
//   - todas las demás páginas → ASP clásico con tablas, igual al común
// Por eso este archivo maneja SOLO el menualumno.asp.
// El resto de las páginas es manejado correctamente por common.js + common.css.
// ============================================================

const href = window.location.href.toLowerCase();
const isMenuAlumno = href.includes('menualumno.asp');

if (!isMenuAlumno) {
    // Nada que hacer en esta página — common.js se encarga del resto
    // Sólo inyectamos el sidebar y los botones flotantes via common.js
    // Este bloque queda vacío intencionalmente.
} else {
    // ============================================================
    // MENÚ PRINCIPAL (menualumno.asp) — estructura Mobirise
    // Reemplazamos toda la página con el diseño moderno
    // ============================================================

    // Extraer nombre del alumno y links de la estructura Mobirise
    // El nombre está en <h5 class="pb-3"> dentro de .title.col-12.col-md-8
    // Los links están en el <ul> dentro del mismo div

    const nameEl = document.querySelector('.title.col-12.col-md-8 h5.pb-3, .col-12.col-md-8 h5');
    const alumnoNombre = nameEl ? nameEl.textContent.trim() : '';

    // Extraer los links del menú original de Mobirise
    const menuLinks = [];
    const ulEl = document.querySelector('.title.col-12.col-md-8 ul, .col-12.col-md-8 ul');
    if (ulEl) {
        ulEl.querySelectorAll('li a').forEach(a => {
            menuLinks.push({ text: a.textContent.trim(), href: a.href });
        });
    }

    // Obtener sessionId de los links (el parámetro ?id=...)
    let sessionId = '';
    if (menuLinks.length > 0) {
        const match = menuLinks[0].href.match(/\?id=([^&]+)/);
        if (match) sessionId = `?id=${match[1]}`;
    }

    // Iconos SVG para cada sección del menú
    const iconMap = {
        'materias del plan': `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`,
        'estado acad': `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>`,
        'ex': `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`,
        'cursado': `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>`,
        'correlatividad para cursar': `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="6" y2="15"></line><circle cx="18" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><path d="M18 9a9 9 0 0 1-9 9"></path></svg>`,
        'correlatividad para rendir': `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12l2 2 4-4"></path></svg>`,
        'inscripci': `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line><line x1="12" y1="14" x2="12" y2="18"></line><line x1="10" y1="16" x2="14" y2="16"></line></svg>`,
        'aviso': `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>`,
        'salir': `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>`,
    };

    const getIcon = (text) => {
        const t = text.toLowerCase();
        for (const [key, svg] of Object.entries(iconMap)) {
            if (t.includes(key)) return svg;
        }
        return `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>`;
    };

    // Logo UTN
    let logoUrl = '';
    try {
        logoUrl = chrome.runtime.getURL('icons/UTN_logo.png');
    } catch(e) {}

    // Construir las cards del menú
    const menuCardsHtml = menuLinks.map(link => {
        const isSalir = link.text.toLowerCase().includes('salir');
        return `
        <a href="${link.href}" class="frlr-menu-card${isSalir ? ' frlr-menu-card--salir' : ''}">
            <span class="frlr-menu-card__icon">${getIcon(link.text)}</span>
            <span class="frlr-menu-card__text">${link.text}</span>
            <span class="frlr-menu-card__arrow">→</span>
        </a>`;
    }).join('');

    // Reemplazar todo el body
    document.body.innerHTML = `
        <div class="frlr-hero">
            <div class="frlr-hero__header">
                ${logoUrl ? `<img src="${logoUrl}" alt="UTN Logo" class="frlr-hero__logo">` : ''}
                <div class="frlr-hero__titles">
                    <div class="frlr-hero__utn">Universidad Tecnológica Nacional</div>
                    <div class="frlr-hero__faculty">Facultad Regional La Rioja</div>
                </div>
            </div>
            <div class="frlr-hero__subtitle">Sistema Académico SYSACAD — Módulo de autogestión alumnos</div>
            ${alumnoNombre ? `<div class="frlr-hero__alumno">Bienvenido/a, <strong>${alumnoNombre}</strong></div>` : ''}
        </div>

        <main class="frlr-main">
            <div class="frlr-menu-grid">
                ${menuCardsHtml}
            </div>
        </main>
    `;

    // Ajustar posición de botones flotantes inyectados por common.js
    const themeBtn = document.getElementById('theme-btn');
    if (themeBtn) themeBtn.style.setProperty('top', '24px', 'important');

    const cafecitoBtn = document.getElementById('cafecito-btn');
    if (cafecitoBtn) cafecitoBtn.style.setProperty('top', '84px', 'important');

    const githubBtn = document.getElementById('github-btn');
    if (githubBtn) githubBtn.style.setProperty('top', '144px', 'important');
}
