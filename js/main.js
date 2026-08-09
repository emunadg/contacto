import { siteData } from './data.js';
document.addEventListener('DOMContentLoaded', () => {
  const logoImg = document.getElementById('logoImg');
  const logoText = document.getElementById('logoText');
  if(siteData.logoImagen){
    logoImg.src = siteData.logoImagen;
    logoImg.style.display = 'block';
    logoText.style.display = 'none';
  } else {
    logoText.textContent = siteData.logoTexto;
  }
  document.getElementById('titulo').textContent = siteData.titulo;
  document.getElementById('subtitulo').textContent = siteData.subtitulo;
  const cont = document.getElementById('botones');
  cont.innerHTML = siteData.links.map(l => `
    <a class="btn ${l.tipo}" href="${l.url}" target="_blank" rel="noopener">
      ${l.label} <span class="dots">⋮</span>
    </a>
  `).join('');
})
