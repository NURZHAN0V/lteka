(function(){
 var KEY='lovateka-cookies';
 try{if(localStorage.getItem(KEY))return}catch(e){}
 var bar=document.createElement('aside');
 bar.className='ck';
 bar.setAttribute('role','dialog');
 bar.setAttribute('aria-label','Файлы cookie');
 bar.innerHTML=
  '<div class="ck-in">'+
  '<h2>Мы используем cookie, чтобы сделать сайт удобнее</h2>'+
  '<div class="ck-main">'+
   '<p>Они нужны, чтобы сайт запоминал вас, а также для статистики и рекламы.</p>'+
   '<p>Хотите выбрать сами? <button type="button" class="ck-link" id="ck-open">Настроить cookie</button></p>'+
   '<div class="ck-actions"><button type="button" class="ck-btn no" id="ck-no">Отклонить</button><button type="button" class="ck-btn yes" id="ck-yes">Принять все cookie</button></div>'+
  '</div>'+
  '<div class="ck-set" id="ck-set" hidden>'+
   '<label><input type="checkbox" checked disabled> <span>Обязательные<small>Нужны, чтобы сайт открывался. Их нельзя отключить.</small></span></label>'+
   '<label><input type="checkbox" id="ck-stats"> <span>Статистика<small>Яндекс Метрика: какие страницы открывают.</small></span></label>'+
   '<label><input type="checkbox" id="ck-ads"> <span>Реклама<small>Объявления на сайте.</small></span></label>'+
   '<div class="ck-actions"><button type="button" class="ck-btn yes" id="ck-save">Сохранить</button></div>'+
  '</div>'+
  '<p class="ck-note"><a href="#" id="ck-list">Ознакомиться со списком cookie-файлов</a> и <a href="#">политикой их обработки</a></p>'+
  '</div>';
 document.body.appendChild(bar);
 function pad(){document.body.style.paddingBottom=bar.offsetHeight+'px'}
 pad();
 window.addEventListener('resize',pad);
 function save(stats,ads){
  try{localStorage.setItem(KEY,JSON.stringify({stats:!!stats,ads:!!ads}))}catch(e){}
  bar.remove();
  document.body.style.paddingBottom='';
 }
 document.getElementById('ck-no').onclick=function(){save(false,false)};
 document.getElementById('ck-yes').onclick=function(){save(true,true)};
 function openSet(){
  document.querySelector('.ck-main').hidden=true;
  document.getElementById('ck-set').hidden=false;
  pad();
 }
 document.getElementById('ck-open').onclick=openSet;
 document.getElementById('ck-list').onclick=function(e){e.preventDefault();openSet()};
 document.getElementById('ck-save').onclick=function(){
  save(document.getElementById('ck-stats').checked,document.getElementById('ck-ads').checked);
 };
})();
