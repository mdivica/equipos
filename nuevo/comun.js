/* Vista previa reemplazada: el sitio nuevo vive en https://mdivica.github.io/ (dic 2026). Esta carpeta redirige allá. */
(function(){ var m={'index.html':'/','':'/','nosotros.html':'/quienes-somos/','equipos.html':'/productos-divica/','partes.html':'/partes-componentes/','catalogo.html':'/catalogo/','contacto.html':'/contacto/','soporte.html':'/asistencia-tecnica-divica/'};
  var SL={1:'/tanque-vacuum/',2:'/alto-vacio-vacflow/',3:'/vacuum-sobre-camion/',4:'/frac-tank-500bls/',5:'/tanque-estacionario/',6:'/low-boy-cargapesada/',7:'/remolque-plataforma/',8:'/volqueta/',9:'/cisterna-material-granel/',10:'/cisterna-combustible/',11:'/equipo-alcantarillado/',12:'/soluciones-a-la-medida/'};
  var f=location.pathname.split('/').pop(); var d=m[f];
  if(f==='ficha.html'){ d=SL[new URLSearchParams(location.search).get('id')]||'/productos-divica/'; }
  location.replace('https://mdivica.github.io'+(d||'/')); })();
/* ══════════════════════════════════════════════════════════════
   DIVICA — Piezas comunes de la maqueta
   Inserta la barra de contacto, el menú y el pie en todas las
   páginas, para que no haya que repetirlos ni se desincronicen.
══════════════════════════════════════════════════════════════ */

const SS = 'https://images.squarespace-cdn.com/content/v1/677fe2dd9524f212e1de1b20/';
const WA = 'https://wa.me/584144614433';

const LOGO = 'logo-divica.png';   /* versión sin fondo gris (antes el PNG de Squarespace traía fondo) */

/* El mismo menú que tiene tu sitio hoy, en el mismo orden.
   Soporte NO va aquí: esa página se llega solo por el QR del
   panel de control del equipo, no desde la web. */
const PAGINAS = [
  ['nosotros.html', 'DIVICA'],
  ['equipos.html',  'Productos'],
  ['partes.html',   'Partes y componentes'],
  ['catalogo.html', 'Catálogo'],
  ['contacto.html', 'Contacto']
];

/* ── Barra de contacto + menú ── */
function montarCabecera(activa){
  const enlaces = PAGINAS.map(([u,t]) =>
    '<a href="'+u+'"'+(u===activa?' class="on"':'')+'>'+t+'</a>').join('');

  document.body.insertAdjacentHTML('afterbegin',
    '<p class="maq">Maqueta de diseño — <b>no es tu sitio</b> — contenido y colores reales</p>' +
    '<div class="top"><div class="top__in">' +
      '<span>Entrega en toda Venezuela · Fabricante directo — sin intermediarios ·</span>' +
      '<a href="tel:+584144614433">+58 414-461-4433</a><span>/</span>' +
      '<a href="tel:+584149451507">+58 414-945-1507</a><span>·</span>' +
      '<a href="mailto:ndiaz@mdivica.com">ndiaz@mdivica.com</a><span>/</span>' +
      '<a href="mailto:administracion@mdivica.com">administracion@mdivica.com</a>' +
    '</div></div>' +
    '<nav class="nav"><div class="nav__in">' +
      '<a class="logo" href="index.html"><img src="'+LOGO+'" alt="Multiservicios DIVICA, C.A."></a>' +
      '<div class="nav__links">' + enlaces + '</div>' +
      '<a class="nav__cta" href="contacto.html">Cotizar</a>' +
    '</div></nav>');
}

/* ── Marcas y pie ── */
const MARCAS = [
  '015a283a-02b6-40f2-a971-7cc26851a099/jurop+logo.png',
  'f0ce9243-a452-4d3d-b31e-045784de8a38/BATTIONI.png',
  '9b79359f-cfb7-4794-933b-e8fb29e5d150/moro+kaiser+logo.png',
  '1e8637e6-1ad7-45ef-9c90-2dc658e65521/Deutz_Logo.svg.png',
  'fe4d9a13-3c9f-4844-9da9-22b0e449b866/vm-motori-logo-png_seeklogo-150247.png',
  '9fb91462-b464-4663-a57c-d5a67bb53851/ISUZU.png',
  'ed695936-f78d-45fa-acf5-b1552610b2ad/betico-logo-2010.png',
  'eb70e8be-b6ab-48da-baa4-2c9e47953e4a/A6CB8F67-C94B-4CF2-A3B2-20E00DE4D153.PNG'
];

function montarPie(conMarcas){
  const marcas = conMarcas
    ? '<section class="mrc"><span class="t">Trabajamos con componentes de</span>' +
      '<div class="pista">' +
      MARCAS.concat(MARCAS).map(m =>
        '<img src="'+SS+m+'?format=300w" alt="" loading="lazy">').join('') +
      '</div></section>'
    : '';

  const mapa = PAGINAS.map(([u,t]) => '<a href="'+u+'">'+t+'</a>').join(' · ');

  document.body.insertAdjacentHTML('beforeend', marcas +
    '<section class="fin">' +
      '<h2 class="rev">Fabricamos soluciones</h2>' +
      '<p class="rev">Si tienes preguntas, necesitas más información sobre nuestros productos o servicios, o deseas trabajar con nosotros, no dudes en ponerte en contacto.</p>' +
      '<div class="fin__b rev">' +
        '<a class="btn btn--sol" href="'+WA+'" target="_blank" rel="noopener">Cotizar por WhatsApp</a>' +
        '<a class="btn btn--claro" href="tel:+584149451507">Llamar ahora</a>' +
      '</div>' +
    '</section>' +
    '<footer class="pie">' +
      '<div style="margin-bottom:14px">' + mapa + '</div>' +
      '© 2026 Multiservicios DIVICA, C.A. · RIF J-31713732-9<br>' +
      'Av. Centenario, Sector San Onofre, Galpón #1 · Ejido 5111, Mérida, Venezuela<br>' +
      '<a href="tel:+584149451507">0414-945-1507</a> · ' +
      '<a href="tel:+584144614433">0414-461-4433</a> · ' +
      '<a href="mailto:ndiaz@mdivica.com">ndiaz@mdivica.com</a> · ' +
      '<a href="mailto:administracion@mdivica.com">administracion@mdivica.com</a>' +
    '</footer>');
}

/* ── Aparición progresiva al hacer scroll ── */
function animarEntradas(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    document.querySelectorAll('.rev').forEach(el => el.classList.add('on'));
    return;
  }
  const io = new IntersectionObserver(entradas => {
    entradas.forEach((en,i) => {
      if(en.isIntersecting){
        setTimeout(() => en.target.classList.add('on'), (i%4)*85);
        io.unobserve(en.target);
      }
    });
  }, {threshold:.1, rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.rev').forEach(el => io.observe(el));
}

/* ── Arranque: cada página llama a esto ── */
function arrancar(activa, conMarcas){
  montarCabecera(activa);
  montarPie(conMarcas !== false);
  animarEntradas();
}
