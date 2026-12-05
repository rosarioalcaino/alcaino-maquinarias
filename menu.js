// Menú del celular: abre y cierra la lista de páginas
{
  const b=document.querySelector('.burger'),m=document.getElementById('menu');
  if(b&&m)b.addEventListener('click',()=>{const o=m.classList.toggle('abierto');b.setAttribute('aria-expanded',o);b.textContent=o?'✕':'☰';b.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú')});
}
