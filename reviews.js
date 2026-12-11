(function(w){
 var KEY='lovateka-review-votes';
 var UP='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" d="M7.5 11.2V21H4.2v-9.8H7.5zM7.5 11.2 11 4a2.1 2.1 0 0 1 2-.1l.2.1A1.7 1.7 0 0 1 14.8 5.6V11H19a2 2 0 0 1 2 2.3l-.9 6.2A2 2 0 0 1 18.1 21H7.5"/></svg>';
 var list=[
  {id:'maria',name:'Мария',letter:'М',stars:5,date:'10 декабря',year:'10 декабря 2026',up:13,down:1,text:'Прочитала за один вечер. Особенно понравился разговор на платформе: герои не говорят о чувствах прямо, всё видно по поступкам.'},
  {id:'dmitry',name:'Дмитрий',letter:'Д',stars:4,date:'9 декабря',year:'9 декабря 2026',up:10,down:0,text:'Тёплая история. В середине хотелось чуть больше событий, но финал порадовал.'},
  {id:'gone',name:'Пользователь не найден',letter:'?',gone:true,stars:5,date:'7 декабря',year:'7 декабря 2026',up:6,down:0,text:'Уютный рассказ для вечера. Обязательно перечитаю.'},
  {id:'alina',name:'Алина',letter:'А',stars:5,date:'6 декабря',year:'6 декабря 2026',up:8,down:0,text:'Очень тихое и тёплое. Записка на платформе запомнилась сильнее, чем сам финал: в ней всё уже сказано.'},
  {id:'sergey',name:'Сергей',letter:'С',stars:3,date:'5 декабря',year:'5 декабря 2026',up:2,down:4,text:'Начало затянуто, я почти бросил на третьей главе. Разговор в конце всё-таки собрал историю.'},
  {id:'olga',name:'Ольга',letter:'О',stars:5,date:'4 декабря',year:'4 декабря 2026',up:11,down:1,text:'Читала в дороге и не заметила, как кончились главы. Герои взрослые, без лишней драмы, и от этого веришь им.'}
 ];
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 function mine(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}}
 function save(map){try{localStorage.setItem(KEY,JSON.stringify(map))}catch(e){}}
 function counts(r){var v=mine()[r.id]||0;return {up:r.up+(v===1?1:0),down:r.down+(v===-1?1:0),vote:v}}
 function stars(n){
  var on='',off='',i;
  for(i=0;i<5;i++){if(i<n)on+='★';else off+='★'}
  return '<span class="stars" role="img" aria-label="'+n+' из 5">'+(on?'<span class="star-on">'+on+'</span>':'')+(off?'<span class="star-off">'+off+'</span>':'')+'</span>';
 }
 function when(r){return '<time title="'+esc(r.year)+'">'+esc(r.date)+'</time>'}
 function who(r){return r.gone?'<strong class="gone">'+esc(r.name)+'</strong>':'<strong>'+esc(r.name)+'</strong>'}
 function votes(r){
  var c=counts(r);
  return '<span class="votes">'+
   '<button type="button" class="vote" data-id="'+r.id+'" data-v="1" aria-pressed="'+(c.vote===1?'true':'false')+'" aria-label="Полезный отзыв">'+UP+'<span>'+c.up+'</span></button>'+
   '<button type="button" class="vote" data-id="'+r.id+'" data-v="-1" aria-pressed="'+(c.vote===-1?'true':'false')+'" aria-label="Бесполезный отзыв"><svg class="down" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" d="M7.5 11.2V21H4.2v-9.8H7.5zM7.5 11.2 11 4a2.1 2.1 0 0 1 2-.1l.2.1A1.7 1.7 0 0 1 14.8 5.6V11H19a2 2 0 0 1 2 2.3l-.9 6.2A2 2 0 0 1 18.1 21H7.5"/></svg><span>'+c.down+'</span></button>'+
  '</span>';
 }
 function tile(r){
  return '<article class="tile">'+
   '<div class="tile-top">'+who(r)+stars(r.stars)+'</div>'+
   '<p>'+esc(r.text)+'</p>'+
   '<div class="tile-foot">'+when(r)+votes(r)+'</div></article>';
 }
 function row(r){
  return '<article class="rev">'+
   '<span class="pic" aria-hidden="true">'+esc(r.letter)+'</span>'+
   '<div class="rev-body"><div class="who">'+who(r)+stars(r.stars)+when(r)+'</div><p>'+esc(r.text)+'</p></div>'+
   votes(r)+'</article>';
 }
 function bindVotes(root,repaint){
  root.addEventListener('click',function(e){
   var b=e.target.closest('.vote');
   if(!b||!root.contains(b))return;
   var id=b.getAttribute('data-id'),v=Number(b.getAttribute('data-v')),map=mine();
   if(map[id]===v)delete map[id];else map[id]=v;
   save(map);
   repaint();
  });
 }
 function bindForm(){
  var dlg=document.getElementById('review-dlg'),open=document.getElementById('open-review');
  if(!dlg||!open)return;
  open.onclick=function(){dlg.showModal()};
  document.getElementById('close-review').onclick=function(){dlg.close()};
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
  var labs=[].slice.call(document.querySelectorAll('#pick label'));
  document.getElementById('pick').onchange=function(e){var v=+e.target.value;labs.forEach(function(l,i){l.classList.toggle('on',i<v)})};
  document.getElementById('f').onsubmit=function(e){
   e.preventDefault();
   var r=document.querySelector('input[name=r]:checked'),c=document.getElementById('c').value.trim(),h=document.getElementById('h');
   if(!r||c.length<25||c.indexOf(' ')<0){h.className='hint warn';h.textContent='Выберите оценку и напишите хотя бы одно предложение о том, что вам запомнилось.';return}
   h.className='hint';h.textContent='Отзыв отправлен на проверку. Если он не пройдёт её, вы получите уведомление и сможете написать заново.';
  };
 }
 w.LovReviews={list:list,tile:tile,row:row,bindVotes:bindVotes,bindForm:bindForm};
})(window);
