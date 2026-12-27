const photos={10:'white',11:'brook',28:'london',26:'shade26',27:'shade27',29:'grey',30:'shade30',36:'milan'}
const ids=[28,36,10,29,11,26,27,30,...models.map((m,i)=>m?.[1]&&!photos[i]?i:0).filter(Boolean)]
const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/-/g,' ')
const dims=i=>models[i][3].trim().replaceAll('х',' × ')+' см'
let expanded=false
const covers={28:'living',36:'emerald',10:'brooklyn'}
const family=i=>models[i][1].split(' ')[0]
const finish=i=>models[i][1].split(' ').slice(1).join(' ')
const londonOptions=[28,27,26,29,30]
const shadeTitle={28:'Слоновая кость',27:'Серо-бежевый',26:'Мокко',29:'Тёмно-серый',30:'Чёрный'}
function shadeStrip(){
 return `<div class="shades"><div class="shadeHead"><span>Цвета модели</span><button aria-label="Предыдущие цвета" onclick="moveShades(this,-1)">‹</button><button aria-label="Следующие цвета" onclick="moveShades(this,1)">›</button></div><div class="shadeTrack" role="group" aria-label="Лондон — варианты цвета">${londonOptions.map(id=>`<button class="shade" onclick="show(${id})" aria-label="Лондон — ${shadeTitle[id]}"><img loading="lazy" src="${id===28?'london':'shade'+id}.webp" alt=""><span>${shadeTitle[id]}</span></button>`).join('')}</div></div>`
}
function moveShades(button,step){
 const track=button.closest('.shades').querySelector('.shadeTrack')
 const limit=track.scrollWidth-track.clientWidth
 const target=step===1&&track.scrollLeft>=limit-2?0:step===-1&&track.scrollLeft<=2?limit:track.scrollLeft+step*(track.firstElementChild.offsetWidth+10)
 track.scrollTo({left:target,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
function render(){
 const matches=ids.filter(i=>norm(q.value.trim()).split(/\s+/).every(w=>norm(models[i][1]+' '+dims(i)).includes(w))&&(!size.value||dims(i).startsWith(size.value.slice(0,2))))
 const filtered=!!(q.value||size.value)
 const pics=matches.filter(i=>photos[i]&&(!matches.includes(28)||i===28||!londonOptions.includes(i))).slice(0,filtered?8:3)
 grid.innerHTML=pics.map(i=>`<article><button onclick="show(${i})"><div class="portrait"><img src="${covers[i]||photos[i]}.webp" alt=""><span>Смотреть модель</span></div><div class="caption"><strong>${family(i)}</strong><span>${models[i][2]} ₽</span></div><small>${finish(i)} · ${dims(i)}</small></button>${i===28?shadeStrip():''}</article>`).join('')
 grid.hidden=!pics.length
 const groups=new Map()
 for(const i of matches){
  if(filtered&&(pics.includes(i)||(pics.includes(28)&&londonOptions.includes(i))))continue
  if(!groups.has(family(i)))groups.set(family(i),[])
  groups.get(family(i)).push(i)
 }
 list.innerHTML=matches.length?[...groups].map(([name,group])=>`<details ${filtered?'open':''}><summary><span>${name}</span><small>${group.length} ${group.length===1?'вариант':group.length<5?'варианта':'вариантов'}</small></summary>${group.map(i=>`<button class="row" onclick="show(${i})"><span>${finish(i)||family(i)}</span><small>${dims(i)}</small><b>${models[i][2]} ₽</b></button>`).join('')}</details>`).join(''):'Ничего не найдено. <button id="resetFilters"><u>Сбросить фильтры</u></button>'
 if(!matches.length)document.getElementById('resetFilters').onclick=()=>{q.value=size.value='';render()}
 list.hidden=!filtered&&!expanded
 more.hidden=filtered
 more.textContent=expanded?'Свернуть каталог':'Все модели и цвета ('+ids.length+')'
 more.setAttribute('aria-expanded',String(expanded))
}
more.onclick=()=>{expanded=!expanded;render();if(!expanded)catalog.scrollIntoView()}
q.oninput=size.onchange=render
render()
function popup(html){bodybox.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function show(i){
 modal.querySelector("video")?.pause()
let [url,name,price]=models[i]
let desc=name.startsWith('Милан')?'Тонкие золотистые отметки на деревянном циферблате оставляют больше места для цвета.':name.startsWith('Бруклин')?'Через открытый циферблат видна стена. Основа из МДФ дополнена зеркальными вставками.':name.startsWith('Лондон')?'Римские цифры расположены по краю круглого деревянного циферблата.':'Фотографии и описание этой модели доступны в исходном каталоге SECUNDUS.'
if(londonOptions.includes(i))popup(`<img src="${photos[i]}.webp" alt="${name}">
<div class="ivory">
<div class="finish">${i===28?"Слоновая кость · Зеркальное золото":shadeTitle[i]}</div>
<h3>Лондон</h3>
<div class="cost"><strong>${price} ₽</strong><span>${dims(i)}</span></div>
${i===28?`<p>На тёплом фоне цвета слоновой кости римские цифры ловят свет. В утреннем солнце золото сияет ярче, а к вечеру даёт мягкие блики.</p>`:`<p>${desc}</p>`}
<button class="btn" id="ask">Оставить заявку</button>
${i===28?`<dl>
<dt>Основа и отделка</dt>
<dd>Фрезеруем корпус из плотного листа МДФ, грунтуем и шлифуем поверхность. Затем наносим полиуретановую краску цвета слоновой кости.</dd>
<dt>Циферблат и инкрустация</dt>
<dd>Рисунок циферблата наносим методом УФ-печати. Для инкрустации вырезаем римские цифры из акрила с зеркальным золотым покрытием.</dd>
<dt>Бесшумный механизм Hermle</dt>
<dd>Часовая и минутная стрелки движутся без слышимого тиканья. Секундной стрелки нет.</dd>
<dt>Упаковка для отправки</dt>
<dd>Укладываем часы в двойную упаковку с защитными вставками из пенопласта, чтобы уберечь корпус и декор в пути.</dd>
</dl>`:`<p><a target="_blank" rel="noopener" href="${url}">Фото и характеристики</a></p>`}</div>`)
else
popup((photos[i]?'<img src="'+photos[i]+'.webp" alt="'+name+'">':'')+'<h3>'+name+'</h3><div class="cost"><strong>'+price+' ₽</strong><span>'+dims(i)+'</span></div><p>'+desc+'</p><p><a target="_blank" rel="noopener" href="'+url+'">Фото и характеристики</a></p><button class=btn id=ask>Оставить заявку</button>')
if([26,27,30].includes(i))bodybox.querySelector('img').insertAdjacentHTML('afterend','<small>Визуализация цвета</small>')
ask.insertAdjacentHTML('beforebegin','<p class="shipping">Доставка до отделения СДЭК — бесплатно</p>')
const siblings=ids.filter(id=>family(id)===family(i))
if(siblings.length>1){
 const label=document.createElement('label')
 label.className='variants'
 label.innerHTML='Вариант исполнения<select>'+siblings.map(id=>'<option value="'+id+'" '+(id===i?'selected':'')+'>'+(finish(id)||family(id))+'</option>').join('')+'</select>'
 label.querySelector('select').onchange=e=>show(Number(e.target.value))
 bodybox.querySelector('.cost').after(label)
}
if(i===28)londonGallery()
else if(londonOptions.includes(i)){
 const photo=bodybox.querySelector('img')
 const caption=photo.nextElementSibling
 const gallery=document.createElement('div')
 gallery.className='gallery'
 const frame=document.createElement('div')
 frame.className='frame'
 photo.replaceWith(gallery)
 frame.append(photo)
 gallery.append(frame)
 if(caption?.matches('small'))gallery.append(caption)
}
const photo=bodybox.querySelector("img");if(photo)enableZoom(photo)
ask.onclick=()=>{modal.querySelector('video')?.pause();order(name)}
}
function order(item='Помощь с выбором'){
popup('<h3>Оставить заявку</h3><p>'+item+'</p><form id=requestForm><label>Ваше имя<input name=client required maxlength=70 autocomplete=name></label><label>Телефон или почта<input name=contact required maxlength=100></label><label>Комментарий<textarea name=note rows=3 maxlength=500 placeholder="Размер, цвет или вопрос"></textarea></label><button class=btn>Подготовить письмо</button><small>Откроется почтовое приложение. Отправьте письмо на abp@mail.ru, чтобы заявка поступила в мастерскую.</small></form><div id=fallback></div>')
requestForm.onsubmit=e=>{e.preventDefault();let d=new FormData(e.target),msg=['Заявка SECUNDUS',item,d.get('client'),d.get('contact'),d.get('note')].join('\n')
fallback.innerHTML='<p>Если почта не открылась, скопируйте заявку и отправьте на abp@mail.ru.</p><textarea readonly rows=5></textarea><button><u>Скопировать заявку</u></button>'
let field=fallback.querySelector('textarea');field.value=msg;fallback.querySelector('button').onclick=async e=>{field.select();try{await navigator.clipboard.writeText(msg);e.target.textContent='Скопировано'}catch{field.focus();field.select()}}
location.href='mailto:abp@mail.ru?subject='+encodeURIComponent('Заявка — '+item)+'&body='+encodeURIComponent(msg)}
}

function londonGallery(){
 const names=['В гостиной','В кабинете','На кухне','Оригинальное фото','Видеообзор · 5 секунд']
 const urls=['living.webp','study.webp','kitchen.webp','london.webp','living.webp']
 const gallery=document.createElement('div')
 gallery.className='gallery'
 gallery.innerHTML='<div class="frame"><img draggable="false"><video hidden playsinline muted controls preload="none" poster="living.webp" src="london.mp4" aria-label="Видеообзор часов Лондон"></video><button aria-label="Предыдущее фото">‹</button><button aria-label="Следующее фото">›</button></div><div class="thumbs">'+urls.map((url,i)=>'<button aria-label="'+names[i]+'"><img alt="" src="'+url+'"></button>').join('')+'</div><small aria-live="polite"></small>'
 bodybox.querySelector('img').replaceWith(gallery)
 const main=gallery.querySelector('img'), thumbs=gallery.querySelectorAll('.thumbs button')
 const video=gallery.querySelector('video')
 modal.onclose=()=>video.pause()
 let index=0,start
 function slide(n){
  index=(n+urls.length)%urls.length
  main.hidden=index===4
  video.hidden=!main.hidden
  if(main.hidden){
   video.currentTime=0
   video.play().catch(()=>{})
  }else video.pause()
  main.src=urls[index]
  main.alt='Лондон, слоновая кость. '+names[index]
  thumbs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
  gallery.querySelector('small').textContent=(index+1)+' / 5 · '+names[index]+(index<3?' · Визуализация':'')
 }
 thumbs.forEach((b,i)=>b.onclick=()=>slide(i))
 gallery.querySelectorAll('.frame button').forEach((b,i)=>b.onclick=()=>slide(index+(i?1:-1)))
 main.onpointerdown=e=>{main.swiped=false;start=e.clientX;main.setPointerCapture(e.pointerId)}
 main.onpointerup=e=>{if(Math.abs(start-e.clientX)>35){main.swiped=true;slide(index+Math.sign(start-e.clientX))}start=undefined}
 modal.onkeydown=e=>{if(!gallery.isConnected||e.target===video)return;if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();slide(index+(e.key==='ArrowRight'?1:-1))}}
 slide(0)
}
if(location.hash==='#london-ivory')show(28)
modal.addEventListener('close',()=>{if(location.hash==='#london-ivory')history.replaceState(null,'',location.pathname+location.search+'#catalog')})
function enableZoom(photo){
 photo.classList.add('enlarge')
 photo.tabIndex=0
 photo.setAttribute('role','button')
 photo.setAttribute('aria-label','Увеличить фото')
 photo.onkeydown=e=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();photo.click()}
 }
 photo.onclick=e=>{
  if(e.detail && photo.swiped){photo.swiped=false;return}
  const viewer=document.getElementById('viewer')
  const canvas=viewer.querySelector('.canvas'), image=canvas.querySelector('img')
  const [exit,zoom]=viewer.querySelectorAll('button')
  image.alt=photo.alt
  image.src=photo.src
  let enlarged=false
  function fit(x=.5,y=.5){
   if(!image.naturalWidth||!viewer.open)return
   const w=canvas.clientWidth,h=canvas.clientHeight
   const scale=Math.min(w/image.naturalWidth,h/image.naturalHeight)*(enlarged?2:1)
   image.style.width=image.naturalWidth*scale+'px'
   image.style.height=image.naturalHeight*scale+'px'
   canvas.scrollLeft=image.offsetWidth*x-w/2
   canvas.scrollTop=image.offsetHeight*y-h/2
   canvas.classList.toggle('big',enlarged)
   zoom.textContent=enlarged?'1×':'2×'
  }
  function toggle(x,y){enlarged=!enlarged;fit(x,y)}
  image.onclick=event=>toggle(event.offsetX/image.offsetWidth,event.offsetY/image.offsetHeight)
  zoom.onclick=()=>toggle()
  exit.onclick=()=>viewer.close()
  canvas.onclick=event=>{if(event.target===canvas)viewer.close()}
  const resize=()=>fit()
  image.onload=resize
  viewer.onclose=()=>{window.removeEventListener('resize',resize);photo.focus({preventScroll:true})}
  viewer.showModal()
  window.addEventListener('resize',resize)
  fit()
 }
}

const cover=document.getElementById('hero'), switcher=document.getElementById('featured')
function changeRoom(){
 const light=cover.classList.toggle('light')
 switcher.textContent=light?'Милан · Изумруд':'Лондон · Слоновая кость'
}
cover.querySelectorAll('.change').forEach(button=>button.onclick=changeRoom)
switcher.onclick=()=>show(cover.classList.contains('light')?36:28)
let gesture
cover.addEventListener('touchstart',e=>{gesture=e.touches.length===1?e.touches[0]:null},{passive:true})
cover.addEventListener('touchend',e=>{
 if(!gesture)return
 const dx=Math.abs(e.changedTouches[0].clientX-gesture.clientX)
 if(dx>55&&dx>Math.abs(e.changedTouches[0].clientY-gesture.clientY)*1.5)changeRoom()
 gesture=null
},{passive:true})
const menuButton=document.getElementById('burger'), navigation=document.getElementById('links')
function toggleMenu(open){
 navigation.classList.toggle('open',open)
 menuButton.setAttribute('aria-expanded',String(open))
 menuButton.textContent=open?'Закрыть':'Меню'
}
menuButton.onclick=()=>toggleMenu(!navigation.classList.contains('open'))
navigation.onclick=()=>toggleMenu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})
