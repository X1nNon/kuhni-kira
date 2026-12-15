'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const icon = name => `<svg class="icon" aria-hidden="true"><use href="assets/icons.svg#i-${name}"></use></svg>`;
const img = (id, small = false) => `assets/img/${id}${small ? '-sm' : ''}.webp`;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const mobile = matchMedia('(max-width:767px)');
const fadeIn = el => {
  if (!reduced.matches) el.animate([{opacity:.55,transform:'scale(1.02)'},{opacity:1,transform:'scale(1)'}],{duration:420,easing:'ease-out'});
};

// Стартовая цена принадлежит серии. Материалы направления не являются спецификацией заказа.
const projects = [
  {id:'plastic', name:'Кухня в пластике', price:'90 900', photos:['c0','h2','plastic2','p3'],
   desc:'Тёмные витрины с подсветкой, фартук с рисунком камня и светлый остров с реечной отделкой.',
   layout:'С островом', material:'FENIX, EGGER, MATTELUX', hardware:'BLUM'},
  {id:'white', name:'Модерн Белый', price:'110 900', photos:['h1','modern1','modern5'],
   desc:'Верхние шкафы под дерево доходят до потолка. Духовой шкаф и микроволновую печь собрали в одну колонну.',
   layout:'Угловая', material:'МДФ в эмали или пластик', hardware:'BLUM, FGV, Unihopper'},
  {id:'provence',name:'Кухня в стиле прованс',price:'95 900',photos:['c2','provence6','provence3','provence1'],
   desc:'Серо-голубые фасады с фрезеровкой и ручками под латунь. У края столешницы оставили место для посадки.',
   layout:'П-образная',material:'МДФ с фрезеровкой и эмалью',hardware:'FGV, Unihopper'},
  {id:'cream',name:'Классика Крем',price:'79 900',photos:['c5','mix7','mix8'],
   desc:'В этом варианте фасады оливковые. Под потолком оставили открытыми деревянные балки, а мойку поставили у окна.',
   layout:'Угловая',material:'Подбираем образцы с дизайнером',hardware:'По проекту'},
  {id:'classic',name:'Классическая кухня',price:'129 900',photos:['classic5','classic3','classic1','classic7'],
   desc:'Светлые рамочные фасады, небольшие ручки и торцевая витрина с подсветкой у края рабочей зоны.',
   layout:'П-образная',material:'МДФ в эмали',hardware:'BLUM, FGV'},
  {id:'mixed',name:'Комбинированная кухня',price:'89 900',photos:['banner0','mix4','p2','mix2'],
   desc:'Столешницу подвели к окну. В острове сделали ящики со стороны кухни, с другой стороны оставили место для двух стульев.',
   layout:'С островом',material:'Массив, шпон, МДФ, эмаль',hardware:'BLUM'},
  {id:'hinged',name:'Распашной шкаф',photos:['swing0','swing4','swing2','swing1'],
   desc:'Светлые фасады и длинные ручки. Посмотрите, как выглядят гладкие и рамочные дверцы в разных комнатах.',
   layout:'Распашные двери'},
  {id:'coupe',name:'Шкаф-купе',photos:['slide1','slide0','slide2'],
   desc:'За раздвижными дверцами с матовым стеклом есть полки и штанги для одежды. На следующих фото видно обе секции.',
   layout:'Раздвижные двери'},
  {id:'hall',name:'Прихожая',photos:['p8','f0','p6','p4'],
   desc:'Варианты для прихожей с закрытыми шкафами. У входа можно оставить нишу для обуви и место, чтобы присесть.',
   layout:'Распашные двери'}
];
const projectById = id => projects.find(p=>p.id === id);
const category = p => p.price ? 'kitchen' : 'closet';
const price = p => p.price ? `от ${p.price.replace(' ','\u00a0')}\u00a0₽` : 'По вашим размерам';
const scenes = [
  {id:'plastic', photo:'h2', alt:'Кухня с подсвеченными витринами и реечным островом',focus:72,
   points:[
    [74,26,'Витрины с подсветкой','Лента проходит вдоль верхнего края. Сквозь тонированное стекло видно, что стоит на полках.'],
    [88,48,'Фартук и столешница','Рисунок камня переходит с рабочей поверхности на стену за мойкой.'],
    [62,73,'Кухонный остров','Светлая столешница спускается до пола, а со стороны гостиной видны вертикальные рейки.']
   ]},
  {id:'mixed',photo:'banner0',alt:'Кухня с чёрным островом, мойкой у окна и обеденным столом',focus:63,
   points:[
    [55,32,'Колонна для техники','Духовой шкаф и микроволновая печь стоят друг над другом. По бокам разместились узкие шкафы.'],
    [82,48,'Мойка у окна','Участок столешницы у окна оставили свободным от навесных шкафов.'],
    [60,69,'Место для завтрака','Под выступом столешницы помещаются два высоких стула.']
   ]},
  {id:'cream',photo:'c5',alt:'Оливковая кухня в доме с деревянными балками',focus:71,
   points:[
    [58,39,'Шкафы в два яруса','Глубокие верхние шкафы доходят до потолка. Под ними разместили ряд шкафов под дерево.'],
    [74,57,'Угловая столешница','Рабочая поверхность проходит вдоль двух стен. Мойка расположена под окном.'],
    [82,74,'Гладкие фасады','Дверцы открываются за верхний край, без выступающих ручек.']
   ]},
  {id:'hall',photo:'f0',alt:'Прихожая с тёмным встроенным шкафом, зеркалом и подвесной консолью',focus:66,
   points:[
    [51,39,'Шкаф до потолка','Четыре тёмные дверцы занимают нишу у входа. Для открывания оставили небольшие ручки.'],
    [86,33,'Зеркало','Зеркало в узкой раме занимает стену от пола до потолка.'],
    [84,62,'Подвесная консоль','Два ящика для ключей и мелочей. Под консолью остаётся свободный пол.']
   ]}
];

const mast = $('.mast'), menu = $('#mobile-nav'), menuBtn = $('.menu-btn');
let nearTop=true;
function headerState(){ mast.classList.toggle('solid',!nearTop || !menu.hidden) }
new IntersectionObserver(([entry])=>{nearTop=entry.isIntersecting;headerState()}).observe($('#sentinel'));
function toggleMenu(open){
  menu.hidden=!open;
  menuBtn.setAttribute('aria-expanded',String(open));
  menuBtn.innerHTML=icon(open?'x':'list');
  headerState();
}
menuBtn.onclick=()=>toggleMenu(menu.hidden);
menu.onclick=()=>toggleMenu(false);
document.addEventListener('click',e=>{
  if(!menu.hidden && !e.composedPath().includes(mast))toggleMenu(false);
  if(!e.target.closest('.point,.tip')) hideTip();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(!menu.hidden){toggleMenu(false);menuBtn.focus()}
    if($('.tip')){const trigger=$('.point[aria-expanded=true]');hideTip();trigger?.focus()}
  }
});
matchMedia('(max-width:1120px)').onchange=()=>toggleMenu(false);
const bar=$('.mbar');
let pastIntro=false, atContacts=false, atExample=false;
function refreshBar(){
  const show=pastIntro&&!atContacts&&!atExample;
  bar.classList.toggle('on',show);bar.inert=!show;
}
new IntersectionObserver(([entry])=>{pastIntro=entry.boundingClientRect.bottom<1;refreshBar()}).observe($('.hero'));
new IntersectionObserver(([entry])=>{atContacts=entry.isIntersecting;refreshBar()}).observe($('#contacts'));
new IntersectionObserver(([entry])=>{atExample=entry.isIntersecting;refreshBar()},{rootMargin:'-20% 0px -15% 0px'}).observe($('#price'));

function swipe(el,move){
  let x=0,y=0;
  el.addEventListener('touchstart',e=>{
    x=e.touches.length===1 ? e.touches[0].clientX : null;
    y=e.touches[0].clientY;
  },{passive:true});
  el.addEventListener('touchend',e=>{
    if(x===null||e.touches.length)return;
    const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
    if(Math.abs(dx)>55 && Math.abs(dx)>1.5*Math.abs(dy))move(dx<0?1:-1);
  },{passive:true});
}

// Координаты в долях исходника с поправкой на object-fit: cover.
const markers=$('.markers'),sceneEl=$('.scene'), heroPhoto=$('#scene-photo');
let slide=0;
function hideTip(){
  $('.tip')?.remove();
  $$('.point').forEach(el=>el.setAttribute('aria-expanded','false'));
}
function toggleTip(btn,title,body){
  const wasOpen=btn.getAttribute('aria-expanded')==='true';
  hideTip();
  if(wasOpen)return;
  btn.setAttribute('aria-expanded','true');
  const box=document.createElement('div');
  box.className='tip'; box.id='detail-note';box.setAttribute('role','status');
  box.innerHTML=`<strong>${title}</strong><p>${body}</p>`;
  markers.append(box);
  const x=btn.offsetLeft, y=btn.offsetTop;
  const left=Math.max(14,Math.min(x-box.offsetWidth/2,markers.clientWidth-box.offsetWidth-14));
  box.style.left=left+'px';
  box.style.top=(y > box.offsetHeight+mast.offsetHeight+32 ? y-box.offsetHeight-30 : y+30)+'px';
}
function placeMarkers(){
  markers.replaceChildren();
  const scene=scenes[slide];
  const w=markers.clientWidth,h=markers.clientHeight;
  const ratio=slide===3?1680/1121:16/9;
  const photoW=Math.max(w,h*ratio),photoH=photoW/ratio;
  const focus=mobile.matches ? scene.focus/100 : .6;
  const copy=$('.intro').getBoundingClientRect(),hero=sceneEl.getBoundingClientRect();
  const textWidth=Math.max(...$$('.intro p,.actions .btn,.go-projects').map(el=>el.getBoundingClientRect().right));
  const titleRange=document.createRange();titleRange.selectNodeContents($('h1'));
  const right=Math.max(textWidth,titleRange.getBoundingClientRect().right);
  for(const [x,y,title,body] of scene.points){
    const left=photoW*x/100-(photoW-w)*focus,top=photoH*y/100-(photoH-h)*.52;
    if(left<25||left>w-25||top<mast.offsetHeight+22||top>h-100)continue;
    if(left<right+25&&top<copy.bottom-hero.top+5&&top>copy.top-hero.top-15)continue;
    const btn=document.createElement('button');
    btn.className='point';btn.style.left=left+'px';btn.style.top=top+'px';
    btn.setAttribute('aria-label',title);btn.setAttribute('aria-expanded','false');
    btn.innerHTML=icon('plus');btn.onclick=()=>toggleTip(btn,title,body);
    markers.append(btn);
  }
}
function changeSlide(step=0){
  slide=(slide+step+scenes.length)%scenes.length;
  const scene=scenes[slide],project=projectById(scene.id);
  if(step){heroPhoto.src=img(scene.photo);fadeIn(heroPhoto)}
  heroPhoto.alt=scene.alt;
  sceneEl.style.setProperty('--mobile-focus',scene.focus+'%');
  $('#slide-no').textContent='0'+(slide+1);
  $('.counter').style.setProperty('--slide',slide*100+'%');
  $('.featured').dataset.project=scene.id;
  $('.featured strong').textContent=project.name;
  $('.featured small').textContent=project.price?'Цена и комплектация':'Фото и комплектация';
  placeMarkers();
}
$$('[data-shift]').forEach(el=>el.onclick=()=>changeSlide(Number(el.dataset.shift)));
swipe(sceneEl,changeSlide);
changeSlide();
new ResizeObserver(placeMarkers).observe(sceneEl);
document.fonts.ready.then(placeMarkers);

let activeGroup='kitchen', saved=new Set();
try{saved=new Set(JSON.parse(localStorage.getItem('kira:saved')||'[]').filter(projectById))}catch{}
function saveButton(el,p){
  if(!el)return;
  const on=saved.has(p.id);
  el.setAttribute('aria-label',(on?'Убрать из избранного. ':'В избранное. ')+p.name);
  el.setAttribute('aria-pressed',String(on));
  el.innerHTML=icon(on?'heart-fill':'heart');
}
function toggleSaved(p){
  if(saved.has(p.id))saved.delete(p.id);else saved.add(p.id);
  try{localStorage.setItem('kira:saved',JSON.stringify([...saved]))}catch{}
  if(activeGroup==='favorite'){
    const focusCard=document.activeElement?.matches('[data-save]');
    renderGrid();
    if(focusCard)$('.fav-filter').focus({preventScroll:true});
  }
  else saveButton($(`[data-save="${p.id}"]`),p);
  if($('#project').open)saveButton($('#save-project'),p);
  updateSaved();
}
function updateSaved(){
  $('#saved-count').textContent=saved.size||'';
}
function renderGrid(){
  const list=projects.filter(p=>activeGroup==='favorite'?saved.has(p.id):category(p)===activeGroup);
  $$('.chip').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.group===activeGroup)));
  $('#price-note').hidden=!list.some(p=>p.price);
  $('#grid').innerHTML=list.map((p,n)=>`
    <article class="card" style="--n:${n}">
      <button class="card-main" data-project="${p.id}" aria-label="${p.name}, ${price(p)}. Фото и комплектация">
        <span class="card-frame"><img loading="lazy" src="${img(p.photos[0],true)}" width="720" height="540" alt="${p.name}"></span>
        <span class="card-info"><span><strong>${p.name}</strong><small>${price(p)}</small></span><span class="round">${icon('arrow-up-right')}</span></span>
      </button>
      <button class="save round" data-save="${p.id}"></button>
    </article>`).join('') || `<div class="empty"><h3>Здесь появятся любимые проекты</h3><p>Нажмите на сердечко на фотографии, чтобы сохранить кухню или шкаф в этом браузере.</p><button class="btn ink" data-group="kitchen">Посмотреть кухни</button></div>`;
  $$('[data-save]').forEach(el=>saveButton(el,projectById(el.dataset.save)));
  updateSaved();
}
renderGrid();
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-group],[data-save],[data-project],[data-close],[data-quote],[data-measure]');
  if(!el)return;
  const data=el.dataset;
  if(data.group){activeGroup=data.group;renderGrid()}
  if(data.save)toggleSaved(projectById(data.save));
  if(data.project)openModel(projectById(data.project),el.matches('.featured')?scenes[slide].photo:null);
  if('close' in data)el.closest('dialog').close();
  if('quote' in data)openQuote();
  if('measure' in data)openQuote(null,'measure');
});

const model=$('#project'),zoom=$('#zoom'),quote=$('#quote');
let current=null,photoIndex=0;
function showPhoto(n){
  photoIndex=(n+current.photos.length)%current.photos.length;
  const src=img(current.photos[photoIndex]);
  $('#main-photo').src=src;
  $('#main-photo').alt=`${current.name}, фотография ${photoIndex+1} из ${current.photos.length}`;
  if(zoom.open){
    $('#zoom img').src=src;
    $('#zoom img').alt=$('#main-photo').alt;
  }
  $$('.thumb').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===photoIndex)));
}
function openModel(p,photo){
  current=p;hideTip();
  $('#model').textContent=p.name;
  $('#cost').textContent=p.price?price(p):'Индивидуальный расчёт';
  $('#description').textContent=p.desc;
  $('#thumbs').innerHTML=p.photos.map((f,i)=>`<button class="thumb" aria-label="Фото ${i+1}"><img alt="" src="${img(f,true)}"></button>`).join('');
  $$('.thumb').forEach((el,i)=>el.onclick=()=>showPhoto(i));
  showPhoto(Math.max(0,p.photos.indexOf(photo)));
  $('#model-spec').innerHTML=`<div><dt>${p.price?'Планировка':'Конструкция'}</dt><dd>${p.layout}</dd></div>
    <div><dt>${p.price?'Варианты фасадов':'Корпус'}</dt><dd>${p.material||'ЛДСП'}</dd></div>
    <div><dt>Фурнитура</dt><dd>${p.hardware||'FGV, Unihopper'}</dd></div>`;
  $('#clarify').textContent=p.price?
    'Стартовая цена серии. Кухню на фото и её комплектацию рассчитываем отдельно.':
    'Пришлите примерные размеры и расскажите, сколько нужно полок, штанг и выдвижных ящиков.';
  $('#to-example').hidden=p.id!=='plastic';
  saveButton($('#save-project'),p);
  model.showModal();
  model.scrollTop=0;
}
$('#save-project').onclick=()=>toggleSaved(current);
$('#to-example').onclick=()=>{model.close();location.hash='price';$('#price').scrollIntoView()};
$('.album-photo').onclick=()=>{zoom.showModal();showPhoto(photoIndex)};
function nextPhoto(step){showPhoto(photoIndex+step)}
$$('[data-photo]').forEach(el=>el.onclick=()=>nextPhoto(Number(el.dataset.photo)));
swipe($('.album-photo'),nextPhoto);
swipe($('#zoom img'),nextPhoto);
for(const el of [model,zoom]){
  el.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();nextPhoto(e.key==='ArrowRight'?1:-1)}
  });
}
$$('dialog').forEach(d=>{
  d.addEventListener('click',e=>{
    const rect=d.getBoundingClientRect();
    if(e.target===d&&(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom))d.close();
  });
});

// Фронтальный вид модулей. Ширина одного модуля 600 мм, на схеме 96 единиц.
let modules=4;
const lengthText=()=>String(modules*6/10).replace('.',',')+' м';
function drawPlan(n){
  modules=n;
  $$('[data-length]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.length===n)));
  const w=n*96, left=(528-w)/2;
  const spec=`Прямая, ${n} ${n===5?'секций':'секции'} по 60 см`;
  $('#module-count').textContent=spec;
  let front='';
  for(let i=0;i<n;i++){
    const drawers=i===n-1;
    front+=`<g transform="translate(${i*96} 0)">
      <rect x="1" y="46" width="94" height="100" fill="var(--tint)"/>
      <path d="M37 139h22"/>
      <rect x="1" y="228" width="94" height="110" fill="var(--tint)"/>
      ${drawers?'<path d="M1 256h94M1 296h94M32 263h32M32 303h32"/>':''}
      <path d="M32 236h32"/>
      <path d="M0 39V13M0 22H96M-4 26L4 18" opacity=".6"/>
      <text x="48" y="17" font-size="13" fill="currentColor" stroke="none">600</text>
    </g>`;
  }
  $('#plan').innerHTML=`<svg role="img" aria-label="Пример кухни длиной ${lengthText()}. ${spec}" viewBox="0 0 528 398" fill="none" text-anchor="middle">
    <g stroke="currentColor" transform="translate(${left},0)" stroke-width="1.25" stroke-linejoin="round">
      ${front}
      <path d="M${w} 39V13 M${w-4} 26l8 -8 M6 338v12h${w-12}v-12 M0 355v29 M${w} 355v29 M0 374h${w} M-5 379l10 -10 M${w-5} 379l10 -10" opacity=".6"/>
      <rect x="-2" y="221" width="${w+4}" height="6" fill="var(--sand)"/>
      <path d="M14 221v-3h68v3M42 218v-29a9 9 0 0 1 18 0v5M46 218v-29a5 5 0 0 1 10 0v5h4M38 207h4m-4 1v-8"/>
      <path d="M${w-182} 221v-4h76v4M${w-174} 217v-3h24v3m14 0v-3h24v3"/>
      <rect x="${w/2-51}" y="363" width="102" height="24" fill="var(--paper)" stroke="none"/>
      <text x="${w/2}" y="380" font-size="20" font-weight="650" fill="currentColor" stroke="none">${n*600} мм</text>
    </g></svg>`;
}
$$('[data-length]').forEach(el=>el.onclick=()=>drawPlan(Number(el.dataset.length)));
drawPlan(4);

// Все поля остаются в браузере. Внешние ссылки открывают только чат компании.
const form=$('#request'),fields=form.elements, itemPicker=$('#item');
$('#item').innerHTML='<option value="kitchen">Кухня по моему проекту</option><option value="closet">Шкаф по моему проекту</option>'+
 projects.map(p=>`<option value="${p.id}">${p.name}</option>`).join('');
let intent='quote', preset='';
function itemChanged(){
  const p=projectById(itemPicker.value);
  const isCabinet=p?!p.price:itemPicker.value==='closet';
  $('#layout-field').hidden=isCabinet;
  $('#size-label').textContent=isCabinet?'Ширина, высота и глубина':'Размеры по стенам';
  fields.size.placeholder=isCabinet?'Например, 180 × 240 × 60 см':'Например, 2,4 × 1,8 м';
  fields.layout.selectedIndex=0;
  if(p?.price) fields.layout.value=p.layout;
  if(intent!=='measure')fields.wishes.placeholder=isCabinet?'Полки, ящики, штанги для одежды':'Цвет, техника, наполнение';
}
itemPicker.onchange=()=>{
  if(intent==='example'){
    if(fields.wishes.value===preset)fields.wishes.value='';
    intent='quote';
  }
  fields.size.value='';itemChanged()
};
function adjustExample(){
  if(intent!=='example'||fields.wishes.value!==preset)return;
  const matching=fields.size.value.trim()===lengthText()&&fields.layout.value==='Прямая';
  preset=(matching?`${modules} ${modules===5?'секций':'секции'} по 60 см. `:'')+`Фасады в пластике ${$('#surface').value}, фурнитура BLUM.`;
  fields.wishes.value=preset;
}
fields.size.oninput=adjustExample;
fields.layout.onchange=adjustExample;
function editRequest(){
  $('#draft').hidden=true;form.hidden=false;
  $('#quote-title').textContent=intent==='measure'?'Бесплатный замер':'Расчёт стоимости';
  quote.scrollTop=0;
}
function openQuote(p=null,mode='quote'){
  intent=mode;
  form.reset();
  itemPicker.value=p?.id || (activeGroup==='closet' && pastIntro?'closet':'kitchen');
  $('#quote-fields').hidden=mode==='measure';
  $('#area-field').hidden=mode!=='measure';
  itemChanged();
  if(mode==='measure')fields.wishes.placeholder='Когда вам удобно встретиться?';
  if(mode==='example'){
    fields.size.value=lengthText();
    fields.layout.value='Прямая';
    preset='';
    adjustExample();
  }
  editRequest();quote.showModal();
}
$('#model-request').onclick=()=>openQuote(current);
$('#example-request').onclick=()=>openQuote(projects[0],'example');
$('#edit').onclick=()=>{editRequest();itemPicker.focus()};
form.onsubmit=e=>{
  e.preventDefault();
  const p=projectById(itemPicker.value);
  const name=itemPicker.selectedOptions[0].textContent;
  const measurement=intent==='measure';
  const lines=[
    measurement?'Здравствуйте! Хочу договориться о бесплатном замере.':'Здравствуйте! Хочу узнать стоимость мебели по своим размерам.',
    p?`Понравился проект "${name}".`:name+'.'
  ];
  if(measurement){
    if(fields.area.value.trim())lines.push('Место замера: '+fields.area.value.trim());
  }else{
    if(!$('#layout-field').hidden&&fields.layout.selectedIndex>0)lines.push('Планировка: '+fields.layout.value);
    if(fields.size.value.trim())lines.push('Размеры: '+fields.size.value.trim());
    if(fields.budget.value.trim())lines.push('Бюджет: '+fields.budget.value.trim());
  }
  if(fields.wishes.value.trim())lines.push(fields.wishes.value.trim());
  if(!measurement&&p?.price)lines.push(`Подскажите, какие размеры, фасады и фурнитура входят в стартовую цену ${p.price} ₽ и сколько будет стоить мой вариант?`);
  else if(measurement)lines.push('Когда сможет приехать ваш инженер?');
  else lines.push('Какие ещё данные нужны для расчёта?');
  $('#message').value=lines.join('\n');
  $('#quote-title').textContent='Текст для чата';
  $('.status').textContent='';
  form.hidden=true;$('#draft').hidden=false;
  quote.scrollTop=0;$('#copy').focus({preventScroll:true});
};
$('#message').oninput=()=>$('.status').textContent='';
$('#copy').onclick=async()=>{
  const text=$('#message');
  if(!text.value.trim()){text.focus();$('.status').textContent='Добавьте текст сообщения.';return}
  try{
    await navigator.clipboard.writeText(text.value);
    $('.status').textContent='Текст скопирован. Откройте чат и вставьте сообщение.';
  }catch{
    text.focus();text.select();
    $('.status').textContent='Текст выделен. Выберите «Копировать» в меню устройства.';
  }
};
