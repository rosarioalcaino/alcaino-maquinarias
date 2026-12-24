// Menú del celular: abre y cierra la lista de páginas
{
  const b=document.querySelector('.burger'),m=document.getElementById('menu');
  if(b&&m)b.addEventListener('click',()=>{const o=m.classList.toggle('abierto');b.setAttribute('aria-expanded',o);b.innerHTML=o?'<i class="fa-solid fa-xmark" aria-hidden="true"></i>':'<i class="fa-solid fa-bars" aria-hidden="true"></i>';b.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú')});
}

// Fotos que van cambiando solas en Máquinas
document.querySelectorAll('.rota').forEach(r=>{
  const fotos=[...r.querySelectorAll('img')],pts=[...r.querySelectorAll('.puntos button')];
  if(fotos.length<2)return;
  let i=0,t=null;
  const ir=n=>{fotos[i].classList.remove('activa');pts[i].removeAttribute('aria-current');i=(n+fotos.length)%fotos.length;fotos[i].classList.add('activa');pts[i].setAttribute('aria-current','true')};
  const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const andar=()=>{if(!quieto){clearInterval(t);t=setInterval(()=>ir(i+1),4000)}};
  pts.forEach((p,n)=>p.addEventListener('click',()=>{ir(n);andar()}));
  r.addEventListener('mouseenter',()=>clearInterval(t));r.addEventListener('mouseleave',andar);
  andar();
});

// Formulario de cotización rápida: se abre encima de la página y envía por WhatsApp
{
  const d=document.getElementById('cotizar'),f=document.getElementById('cot-form'),err=document.getElementById('cot-error');
  if(d&&f&&d.showModal){
    document.querySelectorAll('[data-cotizar]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();err.textContent='';d.showModal();setTimeout(()=>f.nombre.focus(),50)}));
    d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-cerrar]'))d.close()});
    f.addEventListener('submit',e=>{
      e.preventDefault();
      const v=k=>f[k].value.trim();
      if(!v('nombre')){err.textContent='Escriba su nombre para continuar.';f.nombre.focus();return}
      const l=['Hola, quiero cotizar un servicio.','','Nombre: '+v('nombre')];
      if(v('telefono'))l.push('Teléfono: '+v('telefono'));
      l.push('Servicio: '+v('servicio'));
      if(v('lugar'))l.push('Lugar: '+v('lugar'));
      if(v('superficie'))l.push('Superficie: '+v('superficie'));
      if(v('fecha'))l.push('Para cuándo: '+v('fecha'));
      if(v('detalle'))l.push('','Detalle: '+v('detalle'));
      window.open('https://wa.me/56991280516?text='+encodeURIComponent(l.join('\n')),'_blank','noopener');
      d.close();f.reset();
    });
  }
}

// El botón flotante de WhatsApp se esconde mientras hay botones de contacto a la vista, para no taparlos
{
  const w=document.querySelector('.wa-flota'),bs=document.querySelectorAll('.hero-btns,.cta-btns'),vis=new Set();
  if(w&&bs.length&&'IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target));w.classList.toggle('oculto',vis.size>0)});
    bs.forEach(b=>io.observe(b));
  }
}
