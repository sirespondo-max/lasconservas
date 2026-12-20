'use strict';
const filterGroup=document.querySelector('[data-filters]');
if(filterGroup){
  const buttons=[...filterGroup.querySelectorAll('button')];
  const options=[...document.querySelectorAll('[data-method], [data-destination]')];
  const state=document.querySelector('#resultado-filtro');

  function render(choice){
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===choice)));
    let count=0;
    for(const option of options){option.hidden=choice!=='todas'&&!(option.dataset.method||option.dataset.destination).split(' ').includes(choice);if(!option.hidden)count++;}
    state.textContent=count? count+' '+(count===1?'opción disponible.':'opciones disponibles.') : 'No hay una opción revisada para este método.';
  }
  filterGroup.hidden=false;state.hidden=false;render('todas');
  filterGroup.addEventListener('click',e=>{const b=e.target.closest('button[data-filter]');if(b)render(b.dataset.filter);});
}
const mix=document.querySelector('[data-mix-filter]');
if(mix){
  const state=document.querySelector('#resultado-combinaciones');
  const ideas=[...document.querySelectorAll('[data-ingredients]')];
  function renderMix(){
    const picked=[...mix.querySelectorAll('input:checked')].map(e=>e.value);
    let count=0;
    for(const idea of ideas){idea.hidden=picked.length>0&&!idea.dataset.ingredients.split(' ').every(i=>picked.includes(i));if(!idea.hidden)count++;}
    state.textContent=picked.length===0?'Marca los ingredientes que tienes.':count===0?'No hay una combinación revisada con esa selección. Consulta las fichas por producto.':count+(count===1?' idea con tu selección.':' ideas con tu selección.');
  }
  mix.hidden=false;state.hidden=false;renderMix();
  mix.addEventListener('change',renderMix);
}

(() => {
  const season = {"tomate": ["Trasplanta de abril a junio como referencia, una vez pasen las heladas.", "De junio a noviembre en la referencia de huerta. Las campañas de cultivo protegido pueden extender la recolección.", [["Calendario de trasplante", "https://www.zaragoza.es/cont/paginas/catalogopublicaciones/doc/12470.pdf#page=7"], ["Calendario de recolección", "https://www.zaragoza.es/cont/paginas/noticias/calendario.pdf#page=2"]]], "pepino": ["Trasplanta de mayo a julio como referencia, con el terreno templado.", "De junio a octubre en la referencia de huerta. Algunas zonas recolectan también en invierno.", [["Calendario de trasplante", "https://www.zaragoza.es/cont/paginas/catalogopublicaciones/doc/12470.pdf#page=7"], ["Calendario de recolección", "https://www.zaragoza.es/cont/paginas/noticias/calendario.pdf#page=2"], ["Campañas nacionales (MAPA)", "https://www.mapa.gob.es/dam/mapa/contenido/estadisticas/temas/estadisticas-agrarias/2.agricultura/8.-calendarios_siembras-recoleccion/calendario-2014-2016/ccaa/00-espana.pdf#page=9"]]], "pimiento": ["Trasplanta de abril a junio, cuando haya pasado el frío en tu zona.", "De julio a noviembre como referencia de huerta; en algunas zonas y cultivos protegidos se recolecta en otras épocas.", [["Calendario de trasplante", "https://www.zaragoza.es/cont/paginas/catalogopublicaciones/doc/12470.pdf#page=7"], ["Calendario de recolección", "https://www.zaragoza.es/cont/paginas/noticias/calendario.pdf#page=2"], ["Campañas nacionales (MAPA)", "https://www.mapa.gob.es/dam/mapa/contenido/estadisticas/temas/estadisticas-agrarias/2.agricultura/8.-calendarios_siembras-recoleccion/calendario-2014-2016/ccaa/00-espana.pdf#page=10"]]], "calabaza": ["Trasplanta en abril o mayo, o siembra en tierra de abril a junio, cuando ya no se esperen heladas.", "De septiembre a diciembre en la referencia de huerta; el MAPA registra también cosecha de algunas campañas de verano.", [["Calendario de trasplante y siembra", "https://www.zaragoza.es/cont/paginas/catalogopublicaciones/doc/12470.pdf#page=7"], ["Calendario de recolección", "https://www.zaragoza.es/cont/paginas/noticias/calendario.pdf#page=2"], ["Campañas nacionales (MAPA)", "https://www.mapa.gob.es/dam/mapa/contenido/estadisticas/temas/estadisticas-agrarias/2.agricultura/8.-calendarios_siembras-recoleccion/calendario-2014-2016/ccaa/00-espana.pdf#page=9"]]], "calabacin": ["Trasplanta en abril o mayo, o siembra directamente de abril a junio una vez pasado el frío.", "De junio a noviembre en la referencia de huerta. En algunas zonas también hay cosecha fuera de ese tramo.", [["Calendario de trasplante y siembra", "https://www.zaragoza.es/cont/paginas/catalogopublicaciones/doc/12470.pdf#page=7"], ["Calendario de recolección", "https://www.zaragoza.es/cont/paginas/noticias/calendario.pdf#page=2"], ["Campañas nacionales (MAPA)", "https://www.mapa.gob.es/dam/mapa/contenido/estadisticas/temas/estadisticas-agrarias/2.agricultura/8.-calendarios_siembras-recoleccion/calendario-2014-2016/ccaa/00-espana.pdf#page=9"]]], "cebollas": ["Trasplanta plantones de febrero a abril o de septiembre a diciembre en la referencia de huerta; elige una variedad adecuada a la época.", "De abril a octubre en los ciclos de la guía: primero las tempranas y después las tardías.", [["Calendario de trasplante", "https://www.zaragoza.es/cont/paginas/catalogopublicaciones/doc/12470.pdf#page=7"], ["Campañas nacionales (MAPA)", "https://www.mapa.gob.es/dam/mapa/contenido/estadisticas/temas/estadisticas-agrarias/2.agricultura/8.-calendarios_siembras-recoleccion/calendario-2014-2016/ccaa/00-espana.pdf#page=10"]]], "ajos": ["Planta los dientes directamente. Noviembre a enero es una referencia de invierno; las fechas se adelantan o retrasan según la variedad y el clima.", "Junio y julio son la referencia para recoger las cabezas, no los ajetes.", [["Calendario de siembra andaluz", "https://www.juntadeandalucia.es/export/drupaljda/DECO21_Andalhuerto_Educacion_infantil_primaria_2021.pdf#page=43"], ["Campañas nacionales (MAPA)", "https://www.mapa.gob.es/dam/mapa/contenido/estadisticas/temas/estadisticas-agrarias/2.agricultura/8.-calendarios_siembras-recoleccion/calendario-2014-2016/ccaa/00-espana.pdf#page=10"]]], "acelgas": ["Trasplanta de abril a noviembre o siembra directamente de abril a octubre como referencia de huerta de interior.", "Puede recolectarse todo el año donde el clima y la fecha de plantación lo permiten. Corta las hojas exteriores y deja las del centro para que siga creciendo.", [["Calendario de trasplante y siembra", "https://www.zaragoza.es/cont/paginas/catalogopublicaciones/doc/12470.pdf#page=7"], ["Calendario de recolección", "https://www.zaragoza.es/cont/paginas/noticias/calendario.pdf#page=2"]]]};
  const path = location.pathname.replace(/\/index[.]html$/, '/').replace(/^\/+|\/+$/g, '');
  if (!Object.hasOwn(season,path) || document.querySelector('#calendario-ficha')) return;
  const hero = document.querySelector('main .hero');
  if (!hero) return;
  const [plant,harvest,sources] = season[path];
  const months = {"tomate": ["Abril a junio", "Junio a noviembre"], "pepino": ["Mayo a julio", "Junio a octubre"], "pimiento": ["Abril a junio", "Julio a noviembre"], "calabaza": ["Abril a mayo (trasplante); abril a junio (siembra)", "Septiembre a diciembre"], "calabacin": ["Abril a mayo (trasplante); abril a junio (siembra)", "Junio a noviembre"], "cebollas": ["Febrero a abril o septiembre a diciembre", "Abril a octubre"], "ajos": ["Noviembre a enero", "Junio a julio"], "acelgas": ["Abril a noviembre (trasplante); abril a octubre (siembra)", "Enero a diciembre, según el clima"]};
  const [plantMonths,harvestMonths] = months[path];
  const el = (tag, text) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  };
  const block = el('section');
  block.id='calendario-ficha'; block.className='section';
  block.setAttribute('aria-labelledby','calendario-ficha-titulo');
  const h=el('h2','Cuándo plantar y recolectar');
  h.id='calendario-ficha-titulo'; block.append(h);
  for (const [label,range,body] of [['Cuándo plantar:',plantMonths,plant],['Cuándo recolectar:',harvestMonths,harvest]]) {
    const p=el('p'); const chip=el('b',range); chip.className='tag'; chip.setAttribute('data-meses','');
    p.append(el('strong',label), ' ', chip, ' '+body); block.append(p);
  }
  const details = el('details'); details.append(el('summary','Fuentes de la ficha'));
  const list=el('ul');
  for (const [label,url] of sources) {
    const li=el('li'); const a=el('a',label); a.href=url; li.append(a); list.append(li);
  }
  details.append(list); block.append(details);
  const links=el('div'); links.className='pills';
  const a=el('a','Ver calendario por mes'); a.className='pill'; a.href='/#por-mes';
  links.append(a); block.append(links); hero.after(block);
})();
