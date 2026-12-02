/* --- 1. ANIMATION VAGUES (FOND HERO) --- */
const canvas = document.getElementById('waves-canvas');
const ctx = canvas.getContext('2d');
let width, height, tick = 0;

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function drawWaves() {
    ctx.clearRect(0, 0, width, height);
    const lines = 14;
    for (let i = 0; i < lines; i++) {
        ctx.beginPath();
        const alpha = 0.08 + (i / lines) * 0.22;
        ctx.strokeStyle = `rgba(180, 210, 235, ${alpha})`;
        ctx.lineWidth = 1.1;

        for (let x = 0; x <= width; x += 12) {
            const y = height * 0.62
                + Math.sin(x * 0.0035 + tick + i * 0.18) * (45 + i * 4)
                + Math.cos(x * 0.002 - tick * 0.7) * 25;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();
    }
    tick += 0.012;
    requestAnimationFrame(drawWaves);
}
drawWaves();

/* --- 2. EFFET TRUEFOCUS (CADRE SUR LES 3 COMPÉTENCES) --- */
const words = document.querySelectorAll('.focus-word');
const frame = document.getElementById('focus-frame');
const focusContainer = document.getElementById('true-focus');
let currentIndex = 0;

function moveFocusFrame(index) {
    words.forEach((w, i) => w.classList.toggle('active', i === index));
    const target = words[index];
    const parentRect = focusContainer.getBoundingClientRect();
    const rect = target.getBoundingClientRect();

    frame.style.left = (rect.left - parentRect.left) + 'px';
    frame.style.top = (rect.top - parentRect.top) + 'px';
    frame.style.width = rect.width + 'px';
    frame.style.height = rect.height + 'px';
}

words.forEach((word, idx) => {
    word.addEventListener('mouseenter', () => {
        currentIndex = idx;
        moveFocusFrame(currentIndex);
    });
});

window.addEventListener('load', () => moveFocusFrame(0));
window.addEventListener('resize', () => moveFocusFrame(currentIndex));
setInterval(() => {
    currentIndex = (currentIndex + 1) % words.length;
    moveFocusFrame(currentIndex);
}, 2600);

/* --- 3. AFFICHAGE AUTOMATIQUE DES CARTES PROJETS --- */
function renderProjects() {
    const container = document.getElementById('projects-container');
    if (!container || typeof MES_PROJETS === 'undefined') return;

    container.className = MES_PROJETS.length === 1 ? 'projects-single-wrap' : 'projects-multi-grid';

    container.innerHTML = MES_PROJETS.map(p => `
        <article class="project-card" onclick="openProject('${p.id}')">
            <div class="card-top">
                <span class="proj-num">${p.numero}</span>
                <div class="proj-meta-right">
                    <div class="proj-name">${p.titreCarte}</div>
                    <div class="proj-role">${p.sousTitreCarte}</div>
                    <div class="proj-tags">
                        ${p.badges.map(b => `<span>${b}</span>`).join('')}
                    </div>
                </div>
            </div>
            <div class="proj-thumb">
                <img src="${p.imageCouverture}" alt="${p.titreCarte}">
            </div>
            <div class="open-hint">
                <span>Cliquer pour ouvrir le projet, les captures et ma réflexivité</span>
                <span>&rarr;</span>
            </div>
        </article>
    `).join('');

    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--x', (e.clientX - rect.left) + 'px');
            card.style.setProperty('--y', (e.clientY - rect.top) + 'px');
        });
    });
}
renderProjects();

/* --- 4. OUVERTURE DE LA FICHE DÉTAILLÉE D'UN PROJET --- */
function openProject(id) {
    const p = MES_PROJETS.find(item => item.id === id);
    if (!p) return;

    const tableHTML = p.tableau ? `
        <table class="detail-table">
            <thead>
                <tr>${p.tableau.entetes.map(h => `<th>${h}</th>`).join('')}</tr>
            </thead>
            <tbody>
                ${p.tableau.lignes.map(row => `
                    <tr>${row.map((cell, i) => `<td>${i === 0 ? `<strong>${cell}</strong>` : cell}</td>`).join('')}</tr>
                `).join('')}
            </tbody>
        </table>
    ` : '';

    const codeHTML = p.code ? `<div class="code-block">${p.code}</div>` : '';

    const galeresHTML = p.galeres && p.galeres.length ? `
        <div class="detail-section">
            <h3>Là où j'ai galéré (et comment j'ai résolu)</h3>
            <div class="galere-grid">
                ${p.galeres.map(g => `
                    <div class="galere-card">
                        <strong>${g.titre}</strong>
                        ${g.texte}
                    </div>
                `).join('')}
            </div>
        </div>
    ` : '';

    const apprisHTML = p.appris && p.appris.length ? `
        <div class="detail-section">
            <h3>Ce que ce projet m'a apporté techniquement</h3>
            <div class="appris-grid">
                ${p.appris.map(a => `
                    <div class="appris-card">
                        <strong>${a.titre}</strong>
                        ${a.texte}
                    </div>
                `).join('')}
            </div>
        </div>
    ` : '';

    const capturesHTML = p.captures && p.captures.length ? `
        <div class="detail-section">
            <h3>Captures d'écran &amp; preuves de réalisation</h3>
            <p style="font-size:0.88rem; color:var(--muted);">Clique sur une capture pour l'agrandir en plein écran.</p>
            <div class="screenshots-stack">
                ${p.captures.map(c => `
                    <figure class="shot-card" onclick="openLightbox(this)">
                        <img src="${c.image}" alt="Capture du projet">
                        <figcaption>${c.legende}</figcaption>
                    </figure>
                `).join('')}
            </div>
        </div>
    ` : '';

    const reflexiviteHTML = p.reflexivite && p.reflexivite.length ? `
        <div class="detail-section reflexivite-section">
            <h3>Réflexivité — Ce que ce projet m'a apporté sur le plan personnel</h3>
            <p class="reflexivite-intro">Au-delà de la technique, voici ce que cette réalisation m'a appris sur ma façon de travailler et de réagir face aux difficultés :</p>
            <div class="reflexivite-grid">
                ${p.reflexivite.map(r => `
                    <div class="reflexivite-card">
                        <div>
                            <span class="reflexivite-tag">${r.tag}</span>
                            <strong>${r.titre}</strong>
                        </div>
                        <p>${r.texte}</p>
                    </div>
                `).join('')}
            </div>
        </div>
    ` : '';

    document.getElementById('detail-content').innerHTML = `
        <div class="detail-hero">
            <div class="detail-kicker">${p.kicker}</div>
            <h1 class="detail-title">${p.titreComplet}</h1>
            <div class="detail-badges">
                ${p.badgesDetail.map(b => `<span>${b}</span>`).join('')}
            </div>
        </div>

        <div class="detail-section">
            <h3>Présentation du projet</h3>
            <p>${p.presentation}</p>
            ${tableHTML}
        </div>

        <div class="detail-section">
            <h3>Ce que j'ai mis en place techniquement</h3>
            <p>${p.techniqueTexte}</p>
            ${codeHTML}
        </div>

        ${galeresHTML}
        ${apprisHTML}
        ${reflexiviteHTML}
        ${capturesHTML}
    `;

    document.getElementById('main-portfolio').classList.add('hidden');
    document.getElementById('project-detail-view').classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeProject() {
    document.getElementById('project-detail-view').classList.remove('active');
    document.getElementById('main-portfolio').classList.remove('hidden');
}

/* --- 5. LIGHTBOX POUR AGRANDIR LES CAPTURES --- */
function openLightbox(fig) {
    const img = fig.querySelector('img');
    const caption = fig.querySelector('figcaption').innerText;
    document.getElementById('lightbox-img').src = img.src;
    document.getElementById('lightbox-caption').textContent = caption;
    document.getElementById('lightbox').classList.add('active');
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
}

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        closeLightbox();
        closeProject();
    }
});
