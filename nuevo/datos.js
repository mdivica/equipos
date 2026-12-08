/* ══════════════════════════════════════════════════════════════
   DIVICA — Datos del catálogo
   Extraídos del index.html publicado en GitHub Pages.
   6 categorías · 12 equipos, con sus SKU, descripciones y fichas.
══════════════════════════════════════════════════════════════ */

const CATS = [
  {id:'vacuum',   label:'Tanques Vacuum',             desc:'Semirremolques y unidades sobre camión para succión, transporte y descarga de líquidos, lodos y residuos industriales. La línea insignia de DIVICA.'},
  {id:'almacen',  label:'Frac Tanks y Almacenamiento',desc:'Tanques portátiles sobre tren de rodaje y estacionarios para almacenamiento de fluidos, combustibles, ácidos y agua industrial en campo.'},
  {id:'carga',    label:'Carga Pesada',               desc:'Low boys, plataformas y volquetas para el transporte de maquinaria, contenedores y materiales en los sectores construcción, minería y petróleo.'},
  {id:'cisterna', label:'Cisternas',                  desc:'Cisternas neumáticas para producto a granel y cisternas para combustibles, fabricadas bajo normas de seguridad nacionales.'},
  {id:'ambiental',label:'Ambiental y Alcantarillado', desc:'Equipos combinados de vacío + agua a alta presión para limpieza y mantenimiento de redes de alcantarillado y servicios ambientales.'},
  {id:'medida',   label:'Equipos a la Medida',        desc:'Ingeniería y fabricación de unidades especiales para la industria petrolera: flush by, separadores, combinados de decoking y más.'}
];

const C = 'https://images.squarespace-cdn.com/content/';

const EQUIPOS = [
 {id:1, cat:'vacuum', sku:'DVE-MDV-160', fotos:['https://mdivica.github.io/equipos/fotos/vacuum-160-blanco.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-gris.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-gris-mdv-dv.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-mdv-dv.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-blanco-motor.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-motor-rojo.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-motor-bomba.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-flota-gris.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-flota-gris-2.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-gris-2.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-gris-3.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-gris-par.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-gris-montana.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-aerea-gris.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-aerea-blancos.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-flota-aerea-4.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-flota-planta.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-flota-aerea-4b.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-flota-divica.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-entrega-clientes.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-par-planta.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-flota-planta-2.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-par-blancos.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-cliente-azul.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-cliente-azul-2.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-blanco-2.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-trasera.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-trasera-2.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-blanco-vertical.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-negro-motor.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-negro-trasera.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-negro-trasera-2.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-blanco-logo.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-negro.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-conjunto-motor-bomba.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-tablero-control.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-motor-detalle.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-locacion-taladro.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-nocturno.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-en-campo.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-operacion.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-aplicaciones-campo.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-seguridad.jpg', 'https://mdivica.github.io/equipos/fotos/vacuum-160-manejo-lodos.jpg'], name:'Tanque Vacuum MDV-DV',
  desc:'El equipo de referencia para recolección, transporte y descarga de líquidos, lodos y residuos industriales en Venezuela. Conjunto motor diésel de 4 cilindros acoplado a una robusta bomba de vacío, para operaciones de alto rendimiento.',
  img:'https://mdivica.github.io/equipos/fotos/tarjeta-vacuum.jpg',
  specs:[['Capacidad','160 bbl (25.440 L) · disponible 230 bbl'],
         ['Bomba de vacío','JUROP o Battioni Pagani — 425 CFM'],
         ['Vacío máximo','28 inHg'],
         ['Presión de trabajo','15 PSI'],
         ['Motor','Diésel 4 cilindros — 90 HP'],
         ['Tren de rodaje','2 ejes con ballestas tipo R20'],
         ['Material','Acero ASTM A-36'],
         ['Tara','8.800 kg'],
         ['Dimensiones','11 × 2,40 × 3,50 m']]},

 {id:2, cat:'vacuum', sku:'DVE-VFMD-100', fotos:['https://images.squarespace-cdn.com/content/v1/677fe2dd9524f212e1de1b20/10f1ddb2-5b7e-40f1-9ce2-d687ffe6bdd1/BA4606D6-D617-4EDA-B380-70840D1BFB36.PNG', 'https://mdivica.github.io/equipos/fotos/alto-vacio-vacflow-md.jpg', 'https://mdivica.github.io/equipos/fotos/vacflow-limpieza-tanques.jpg', 'https://mdivica.github.io/equipos/fotos/vacflow-recuperacion-derrames.jpg'], name:'Alto Vacío VAC-FLOW MD',
  desc:'Sistema de alto vacío tipo semirremolque impulsado por blower lobular helicoidal JUROP HELIX 1500 con motor diésel independiente. Succiona líquidos, lodos y sólidos en operaciones exigentes.',
  img:C+'v1/677fe2dd9524f212e1de1b20/10f1ddb2-5b7e-40f1-9ce2-d687ffe6bdd1/BA4606D6-D617-4EDA-B380-70840D1BFB36.PNG',
  specs:[['Capacidad','100 bbl (≈ 15.900 L)'],
         ['Blower','JUROP HELIX 1500 — tri-lobular helicoidal'],
         ['Caudal','≈ 5.000 CFM libre / 4.800 CFM @ 27 inHg'],
         ['Motor','Diésel independiente']]},

 {id:3, cat:'vacuum', sku:'DVE-VSC-080', name:'Vacuum sobre Camión 60–80 BLS',
  desc:'Unidad de succión al vacío montada sobre camión, diseñada para operaciones exigentes en la industria petrolera, ambiental e industrial. Su formato compacto facilita el acceso a sitios difíciles.',
  img:C+'v1/677fe2dd9524f212e1de1b20/13e2fdbc-f9f3-4273-9069-6a4deda435ae/e814f69a-2f54-4612-bf28-f589269e3f46.png',
  specs:[['Capacidad','60 – 80 bbl según configuración'],
         ['Montaje','Sobre chasis de camión'],
         ['Bomba de vacío','JUROP o Battioni Pagani']]},

 {id:4, cat:'almacen', sku:'DVE-MDFT-500', fotos:['https://mdivica.github.io/equipos/fotos/frac-tank-500-flota-azul.jpg', 'https://mdivica.github.io/equipos/fotos/frac-tank-500-campo.jpg', 'https://mdivica.github.io/equipos/fotos/frac-tank-500-flota-azul-2.jpg', 'https://mdivica.github.io/equipos/fotos/frac-tank-500-trailer.jpg', 'https://mdivica.github.io/equipos/fotos/frac-tank-500-par-trailer.jpg', 'https://mdivica.github.io/equipos/fotos/frac-tank-500-campo-2.jpg', 'https://mdivica.github.io/equipos/fotos/frac-tank-500-flota-campo.jpg', 'https://mdivica.github.io/equipos/fotos/frac-tank-500-negro-campo.jpg', 'https://mdivica.github.io/equipos/fotos/frac-tank-500-negro-largo.jpg', 'https://mdivica.github.io/equipos/fotos/frac-tank-500-negro-escalera.jpg', 'https://mdivica.github.io/equipos/fotos/frac-tank-500-carretera.jpg', 'https://mdivica.github.io/equipos/fotos/frac-tank-500-negro.jpg', 'https://mdivica.github.io/equipos/fotos/frac-tank-500-operacion.jpg'], name:'Frac Tank MDFT-DFT',
  desc:'Tanque de almacenamiento portátil sobre tren de rodaje para la industria petrolera. Almacenamiento seguro de combustibles, agua, ácidos, geles y fluidos de producción.',
  img:'https://mdivica.github.io/equipos/fotos/tarjeta-frac-tank.jpg',
  specs:[['Capacidad','500 bbl (79.490 L) · disponible 250 bbl'],
         ['Material','Acero al carbono certificado ASTM A-36'],
         ['Descarga','Manifold 6" con 3 salidas y válvulas 4"'],
         ['Carga','Puerto de 4" y drenaje en el punto más bajo'],
         ['Inspección','2 bocas de visita de 21" con medidor de nivel']]},

 {id:5, cat:'almacen', sku:'DVE-TES-001', name:'Tanque Estacionario para Fluidos',
  desc:'Solución segura para almacenamiento temporal o permanente de agua, químicos y fluidos industriales. Adaptable a plantas industriales, obras civiles y campos de producción.',
  img:C+'v1/677fe2dd9524f212e1de1b20/2e7e0cef-9e94-44ac-821b-1f2763d0804b/da352f71-9fa7-475d-b288-41c079919524.png',
  specs:[['Capacidad','A requerimiento del cliente'],
         ['Material','Acero al carbono ASTM A-36'],
         ['Recubrimiento','Anticorrosivo según fluido a almacenar']]},

 {id:6, cat:'carga', sku:'DVE-LBD-120', fotos:['https://mdivica.github.io/equipos/fotos/low-boy-3ejes-rampas.jpg', 'https://mdivica.github.io/equipos/fotos/low-boy-rampas-trasera.jpg', 'https://mdivica.github.io/equipos/fotos/low-boy-3ejes-carretera.jpg', 'https://mdivica.github.io/equipos/fotos/low-boy-cuello.jpg', 'https://mdivica.github.io/equipos/fotos/low-boy-cuello-desmontable.jpg', 'https://mdivica.github.io/equipos/fotos/low-boy-cama-baja-galpon.jpg', 'https://mdivica.github.io/equipos/fotos/low-boy-con-taladro.jpg'], name:'Low Boy MDVL-LBD',
  desc:'Semirremolque especializado para el transporte de maquinaria pesada, equipos industriales y cargas sobredimensionadas. Se diseña y configura a la medida de cada operación.',
  img:'https://mdivica.github.io/equipos/fotos/tarjeta-low-boy.jpg',
  specs:[['Capacidad de carga','30, 60, 80, 100 y 120 toneladas'],
         ['Configuraciones','2, 3, 4 y más ejes según carga'],
         ['Rampa de acceso','Hidráulica o mecánica según modelo']]},

 {id:7, cat:'carga', sku:'DVE-PLT-035', fotos:['https://mdivica.github.io/equipos/fotos/plataforma-2ejes-logo.jpg', 'https://mdivica.github.io/equipos/fotos/plataforma-2ejes.jpg', 'https://mdivica.github.io/equipos/fotos/plataforma-3ejes.jpg', 'https://images.squarespace-cdn.com/content/v1/677fe2dd9524f212e1de1b20/b9813fe8-def7-419d-8f0c-92750a3a3d03/IMG_3021.JPEG', 'https://images.squarespace-cdn.com/content/v1/677fe2dd9524f212e1de1b20/646ec4a4-47fe-4cf2-866f-1dd09f0a7c98/3cb9fd99-aef2-4865-87ff-5d8d9e6147bd.JPEG', 'https://mdivica.github.io/equipos/fotos/plataforma-con-generador.jpg', 'https://mdivica.github.io/equipos/fotos/plataforma-2ejes-detalle.jpg'], name:'Plataforma de Carga Pesada',
  desc:'Semirremolque versátil para transporte de carga pesada convencional, contenedores o materiales industriales. Fabricada en acero de alta resistencia con piso antideslizante.',
  img:C+'v1/677fe2dd9524f212e1de1b20/b9813fe8-def7-419d-8f0c-92750a3a3d03/IMG_3021.JPEG',
  specs:[['Capacidad','Hasta 35 toneladas'],
         ['Ejes','2 y 3 ejes'],
         ['Piso','Acero de alta resistencia antideslizante'],
         ['Suspensión','Reyco']]},

 {id:8, cat:'carga', sku:'DVE-VLQ-001', name:'Volqueta para Carga Pesada',
  desc:'Equipo de alta capacidad para el traslado de materiales rocosos, áridos o de construcción. Construcción reforzada para entornos exigentes como minería y obra civil.',
  img:C+'v1/677fe2dd9524f212e1de1b20/edfb3054-bbb4-4fe6-852a-137689e51ea5/4336563d-23e8-447f-bd4e-43ea9fe78222.png',
  specs:[['Tipo','Volqueta / batea de volteo reforzada'],
         ['Material','Acero de alta resistencia estructural'],
         ['Accionamiento','Sistema hidráulico de volteo']]},

 {id:9, cat:'cisterna', sku:'DVE-MDVDT-01', fotos:['https://mdivica.github.io/equipos/fotos/cisterna-granel-28m3-portada.jpg', 'https://mdivica.github.io/equipos/fotos/cisterna-granel-28m3-lateral.jpg', 'https://mdivica.github.io/equipos/fotos/cisterna-granel-28m3-trasera.jpg', 'https://mdivica.github.io/equipos/fotos/cisterna-granel-28m3-frontal.jpg', 'https://mdivica.github.io/equipos/fotos/cisterna-granel-soplador.jpg', 'https://images.squarespace-cdn.com/content/v1/677fe2dd9524f212e1de1b20/7bd278ec-d13c-48d4-924a-b457a1770919/IMG_1750.JPEG', 'https://images.squarespace-cdn.com/content/v1/677fe2dd9524f212e1de1b20/e56c9d9d-7986-4c22-bbfb-10a32dcd3d4c/00252506-c579-46e1-a723-e3551bbb8832.JPEG', 'https://images.squarespace-cdn.com/content/v1/677fe2dd9524f212e1de1b20/9950c63e-390f-4291-b544-8c6cfc1a054d/20130806_085826.JPEG', 'https://images.squarespace-cdn.com/content/v1/677fe2dd9524f212e1de1b20/d4bbbf6f-d239-452d-9337-5d091750c2f4/20140312_173649.JPEG', 'https://mdivica.github.io/equipos/fotos/cisterna-granel-aireadores.jpg', 'https://mdivica.github.io/equipos/fotos/cisterna-granel-soplador-d807.jpg'], name:'Cisterna para Producto a Granel MDV-DT',
  desc:'Cisterna neumática para el transporte de productos pulverizados. Su diseño con tres conos a 45° optimiza la descarga: cada cono cuenta con un sistema de aireación que fluidifica el producto.',
  img:C+'v1/677fe2dd9524f212e1de1b20/7bd278ec-d13c-48d4-924a-b457a1770919/IMG_1750.JPEG',
  specs:[['Producto','Cemento, cal, harina y pulverizados'],
         ['Material','Acero al carbono'],
         ['Diseño','3 conos con inclinación de 45°'],
         ['Descarga','Neumática con aireadores por cono']]},

 {id:10, cat:'cisterna', sku:'DVE-CCB-001', name:'Cisterna para Combustibles',
  desc:'Tanque diseñado para el transporte y almacenamiento seguro de diésel o gasolina. Cumple con normas de seguridad para aplicaciones en energía, transporte y distribución.',
  img:C+'v1/677fe2dd9524f212e1de1b20/d61ecc6b-3481-4774-b10e-a18473a2b082/1d90501c-1089-4207-bfe4-6e9031766eb2.png',
  specs:[['Producto','Diésel, gasolina y derivados'],
         ['Material','Acero al carbono'],
         ['Seguridad','Normas para transporte de combustibles']]},

 {id:11, cat:'ambiental', sku:'DVE-DVMC-01', name:'Equipo Mixto de Alcantarillado DVMC',
  desc:'Equipo diseñado para la limpieza y mantenimiento eficiente de redes de alcantarillado. Combina sistema de succión por vacío y agua a alta presión para desobstruir y aspirar en una sola unidad.',
  img:C+'v1/677fe2dd9524f212e1de1b20/134d71b9-6d24-402a-af4d-49c152acc7f9/7D6DE5F3-C6B1-45C0-9A9E-AF9EDAB217C9.PNG',
  specs:[['Sistema de vacío','Soplador de lóbulos de alto caudal'],
         ['Sistema hidrojet','Bomba de agua a alta presión con carrete'],
         ['Modo dual','Válvula de 4 vías: succión ↔ presión']]},

 {id:12, cat:'medida', sku:'DVE-CUSTOM', fotos:['https://images.squarespace-cdn.com/content/v1/677fe2dd9524f212e1de1b20/1b22a5fb-b9c5-4079-b806-5869854f5711/1161a2e6-4f71-4fe5-a4c9-4ff630623ee6.png', 'https://mdivica.github.io/equipos/fotos/fabricacion-soldadura.jpg', 'https://mdivica.github.io/equipos/fotos/fabricacion-hse.jpg'], name:'Soluciones a la Medida — Industria Petrolera',
  desc:'Fabricamos soluciones integrales para la industria petrolera, diseñadas para operar en entornos exigentes: tanques para equipos flush by, remolques para separadores, mezcladores y calentamiento de crudo.',
  img:C+'v1/677fe2dd9524f212e1de1b20/1b22a5fb-b9c5-4079-b806-5869854f5711/1161a2e6-4f71-4fe5-a4c9-4ff630623ee6.png',
  specs:[['Alcance','Ingeniería, fabricación y puesta en marcha'],
         ['Normas','ASME Secc. VIII Div. 1 · ASTM A-36 · alivios ASME'],
         ['Paquete refinería','Forros AR400/AR450 · arrestallamas · puesta a tierra']]}
];

function equipoPorId(id){ return EQUIPOS.find(e => e.id === Number(id)) || EQUIPOS[0]; }
function catPorId(id){ return CATS.find(c => c.id === id); }


/* Fotos de cada equipo: la primera de "fotos" es la portada de la ficha.
   Si un equipo no tiene "fotos", se usa su "img". */
function fotosDe(e){ return (e.fotos && e.fotos.length) ? e.fotos : [e.img]; }
function urlFoto(u, ancho){
  if(!/squarespace-cdn/.test(u)) return u;          /* fotos propias en GitHub: tal cual */
  return u.split('?')[0] + '?format=' + (ancho||1400) + 'w';
}
