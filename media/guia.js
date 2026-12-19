'use strict';
const filterGroup=document.querySelector('[data-filters]');
if(filterGroup){
  const buttons=[...filterGroup.querySelectorAll('button')];
  const options=[...document.querySelectorAll('[data-destination]')];
  const state=document.querySelector('#resultado-filtro');
  const label={todas:'todas',nevera:'la nevera',congelador:'el congelador',despensa:'la despensa'};
  function render(choice){
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===choice)));
    let count=0;
    for(const option of options){option.hidden=choice!=='todas'&&option.dataset.destination!==choice;if(!option.hidden)count++;}
    state.textContent=count? count+' '+(count===1?'opción disponible.':'opciones disponibles.') : 'Aún no hay una opción revisada para '+label[choice]+'. Elige otro destino.';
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
