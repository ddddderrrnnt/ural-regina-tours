const trips=[
['iremel','Большой Иремель','Горы','За границей леса тропа выходит к каменной россыпи. В ясную погоду с вершины видно, как один за другим уходят за горизонт хребты Южного Урала.','Подъём, перепад высот и зимнюю экипировку лучше обсудить заранее. Спросите, какой путь выбрала группа и что будет в случае сильного ветра.'],
['zubchatki','Инзерские Зубчатки','Горы','За стеной елей вырастают каменные башни. Издалека они похожи на крепость, а вблизи между ними открываются узкие проходы и небольшие поляны.','Уточните, какая часть пути проходит пешком, как организован подъезд к хребту и нужны ли треккинговые палки.'],
['ekaterinburg','Екатеринбург','Город','От Плотинки можно пройти вдоль Городского пруда к дому Севастьянова. На одном берегу — старые особняки, на другом отражаются в воде стеклянные башни.','Расскажите, что вам ближе — прогулки по городу, архитектура или музеи. На праздники у выставок бывает особый график.'],
['yandyk','Хутор Яндык','За городом','Вариант для тех, кому хочется встретить Новый год за городом. Можно подобрать спокойную поездку с близкими вместо длинного горного маршрута.','Сообщите состав компании и пожелания по размещению. Уточните, как добраться до хутора, что входит в питание и программу.'],
['ufa','Уфа','Город','Два повода прогуляться по Уфе — музей Нестерова и музей полярников имени Валериана Альбанова. Об этих местах Регина рассказывает в своём канале.','Укажите, сколько времени есть на знакомство с городом и хочется ли включить экскурсию в музей.'],
['altai','Алтай','Горы','Бирюзовая Катунь, перевалы Чуйского тракта и синие силуэты гор. Можно сосредоточиться на одной долине или отправиться в дорогу с остановками у рек и смотровых площадок.','Сколько часов в день вам комфортно проводить в машине? Это поможет выбрать маршрут и места ночёвок.'],
['baikal','Байкал','Озёра','Зимой сюда едут за прозрачным льдом и гротами, летом — за прогулками вдоль берега. Для первого знакомства можно рассмотреть Листвянку или остров Ольхон.','Назовите желаемый месяц. Зимой доступность переездов зависит от ледовой обстановки и официальных разрешений.'],
['kamchatka','Камчатка','Горы','Вулканические склоны, чёрный песок и волны Тихого океана. В одной поездке можно совместить пешие прогулки и знакомство с побережьем.','Обсудите запасные дни на случай непогоды, перелёт и уровень подготовки группы.']
]
const $=s=>document.querySelector(s), main=$('main'), dialog=$('dialog'), page=document.body.dataset.page
const p=new URLSearchParams(location.search),id=trips.findIndex(t=>t[0]===page)
const tg='https://t.me/reginarobi', channel='https://t.me/regina_dusha/', start='2026-12-31', end='2027-01-02'
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
const today=iso(new Date()), active=today<=start
const valid=d=>/^\d{4}-\d\d-\d\d$/.test(d)&&d>=today&&iso(new Date(d+'T12:00'))===d
let dest=trips.findIndex(t=>t[0]===p.get('to')),date=valid(p.get('date'))?p.get('date'):'',guests=Math.min(30,Math.max(1,parseInt(p.get('n'))||1))
const fmt=d=>new Date(d+'T12:00').toLocaleDateString('ru',{day:'numeric',month:'long',year:'numeric'})
const offer=i=>active&&i<4
const season='31 дек — 2 янв'
const arrow='<svg viewBox="0 0 24 24"><path d="M4 20 20 4M5 4h15v15"/></svg>'
const icon=d=>'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
const icons=[icon('M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0'),icon('M3 5h18v16H3zM3 10h18M8 2v5M16 2v5'),icon('M2 21v-2q0-5 7-5t7 5v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M17 3q6 4 0 8M18 14q4 1 4 6')]
const search=()=>'<div class="search">'+['Куда','Даты','Гости'].map((x,i)=>'<button data-pick="'+i+'">'+icons[i]+'<span class="'+(dest>=0&&i===0?'long':'')+'">'+([trips[dest]?.[1],date&&fmt(date),guests>1&&String(guests)][i]||x)+'</span>'+icon('M6 9l6 6 6-6')+'</button>').join('')+'<button aria-label="Найти тур" class="go">'+icon('M16 16l6 6M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0')+'</button></div>'
const all=trips.map((_,i)=>i)
function cards(ids,home=false){
 return '<div class="grid '+(home?'feature':'')+'">'+ids.map(i=>'<a class="card" href="'+trips[i][0]+'.html?n='+guests+'&date='+date+'"><img src="'+i+'.webp" alt=""><b>'+(offer(i)&&(!date||date===start)?season:date?'Запросить дату':'По запросу')+'</b><strong>'+trips[i][1]+arrow+'</strong></a>').join('')+'</div>'
}
const action='<section class="cta"><h2>Куда хочется вам?</h2><button class="pill dark" data-ask>Подобрать поездку '+arrow+'</button></section>'
const heading=(name,link,label)=>'<div class="heading"><h2>'+name+'</h2><a class="pill" href="'+link+'.html">'+label+arrow+'</a></div>'
const show=content=>{dialog.innerHTML='<button class="close" aria-label="Закрыть">×</button>'+content;dialog.showModal();$('.close').onclick=()=>dialog.close()}
dialog.onclick=e=>{
 const r=dialog.getBoundingClientRect()
 if(e.target===dialog && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close()
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function motion(el,frames,duration=280){
 if(!reduced.matches && el) return el.animate(frames,{duration,easing:'cubic-bezier(.2,.72,.25,1)'})
}
$('#burger').onclick=e=>e.target.setAttribute('aria-expanded',$('nav').classList.toggle('open'))
let slide=0
if(page==='index'){
 main.innerHTML='<section class="hero"><img class="cover" alt="" src="hero.webp"><div class="intro"><small>Путешествия по России</small><h1>Урал<br>с Региной</h1></div>'+search()+'<div class="controls"><button aria-label="Назад">←</button><span>01 / 04</span><button aria-label="Вперёд">→</button></div></section>'+heading((active?'Ближайшие туры':'Выбор Регины')+'<sup>03</sup>','tours','Все маршруты')+cards([0,1,3],true)+heading('Дальше по России','calendar','Календарь')+cards([5,6,7])+action
 document.querySelectorAll('.controls button').forEach((el,k)=>el.onclick=()=>{
 slide=(slide+(k?1:3))%4
 const old=$('.cover').cloneNode()
 old.className='cover leaving'
 $('.hero').append(old)
 $('.cover').src=['hero',5,6,7][slide]+'.webp'
 $('.hero').classList.toggle('other',!!slide)
 $('.intro h1').innerHTML=['Урал','Алтай','Байкал','Камчатка'][slide]+'<br>с Региной'
 const dir=k?1:-1
 const fade=motion(old,[{opacity:1},{opacity:0}],440)
 if(fade)fade.onfinish=()=>old.remove()
 else old.remove()
 motion($('.intro h1'),[{opacity:0,translate:dir*25+'px 0'},{opacity:1,translate:'0 0'}],440)
 motion($('.controls span'),[{opacity:0},{opacity:1}])
 $('.controls span').textContent='0'+(slide+1)+' / 04'
 dest=slide?slide+4:-1;refresh()
 })
}
function refresh(){
 if(!$('.search'))return
 const before=Array.from(document.querySelectorAll('.search span'),el=>el.textContent)
 $('.search').outerHTML=search()
 document.querySelectorAll('.search span').forEach((el,i)=>{
  if(el.textContent!==before[i])motion(el,[{opacity:0,translate:'0 5px'},{opacity:1,translate:'0 0'}])
 })
}
function results(){
 const list=dest<0?all:[dest]
 const matched=list.filter(i=>offer(i)&&date===start)
 $('#results').innerHTML=(date?'<p>'+fmt(date)+' · Гостей — '+guests+'</p>'+(matched.length?'<h2>Выезды по подборке</h2>'+cards(matched):'<p>На эту дату нет опубликованных выездов. Можно уточнить варианты у Регины.</p>'):'')+((date?list.filter(i=>!matched.includes(i)):list).length? (date?'<h3>Подбор по запросу</h3>':'')+cards(list.filter(i=>!matched.includes(i))):'')
}
if(page==='tours'){
 main.innerHTML='<article><h1>Маршруты</h1><div class="filter">'+search()+'<a href="tours.html">Сбросить</a></div><div id="results"></div></article>'+action
 results()
}
function submitSearch(){location.href='tours.html?to='+(trips[dest]?.[0]||'')+'&date='+date+'&n='+guests}
function pick(i){
 if(i===0){
 show('<h3>Куда поедем?</h3>'+[-1,...all].map(j=>'<button class="option" data-dest="'+j+'">'+(trips[j]?.[1]||'Все направления')+(dest===j?' ✓':'')+'</button>').join(''))
 dialog.querySelectorAll('.option').forEach(b=>b.onclick=()=>{dest=+b.dataset.dest;dialog.close();refresh()})
 }else if(i===1){
 show('<h3>Дата выезда</h3><input aria-label="Дата" type="date" min="'+today+'" value="'+date+'">'+(active?'<button class="option" id="ny">Новый год · '+season+'</button>':'')+'<button class="option" id="reset">Любые даты</button><button class="pill dark" id="done">Выбрать</button>')
 const save=d=>{date=d;dialog.close();refresh()}
 if(active)$('#ny').onclick=()=>save(start)
 $('#reset').onclick=()=>save('')
 $('#done').onclick=()=>{let b=$('dialog input');if(b.reportValidity())save(b.value)}
 }else{
 show('<h3>Сколько гостей?</h3><form><input type="number" aria-label="Гости" required min="1" max="30" value="'+guests+'"><button class="pill dark">Выбрать</button></form>')
 $('dialog form').onsubmit=e=>{e.preventDefault();guests=+$('dialog input').value;dialog.close();refresh()}
 }
}
const source='<a class="source" href="'+channel+'552" target="_blank" rel="noopener">Анонс Регины ↗</a>'
if(page==='calendar'){
 main.innerHTML='<article><h1>Календарь</h1><div class="split"><div id="month"></div><section id="schedule"></section></div></article>'+action
 let selected=date||(active?start:today), cursor=new Date(selected+'T12:00')
 cursor.setDate(1)
 function draw(){
 const y=cursor.getFullYear(),m=cursor.getMonth()
 let cells='<i style="grid-column:span '+((cursor.getDay()+6)%7)+'"></i>'
 if(cursor.getDay()===1)cells=''
 for(let i=1;i<=new Date(y,m+1,0).getDate();i++){
 const d=iso(new Date(y,m,i))
 cells+='<button '+(d<today?'disabled':'')+' data-day="'+d+'" class="'+(active&&d>=start&&d<=end?'event ':'')+(d===selected?'selected':'')+'">'+i+'</button>'
 }
 $('#month').innerHTML='<div class="heading"><button aria-label="Предыдущий месяц" '+(iso(cursor)<=today?'disabled':'')+'>←</button><b>'+cursor.toLocaleDateString('ru',{month:'long',year:'numeric'})+'</b><button aria-label="Следующий месяц">→</button></div><div class="days">'+'Пн Вт Ср Чт Пт Сб Вс'.split(' ').map(x=>'<small>'+x+'</small>').join('')+cells+'</div><p>Выберите день, чтобы посмотреть поездки.</p>'
 $('#month .heading button:first-child').onclick=()=>move(-1)
 $('#month .heading button:last-child').onclick=()=>move(1)
 function move(k){cursor.setMonth(m+k);selected=iso(cursor)<today?today:iso(cursor);draw()}
 document.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{selected=b.dataset.day;draw()})
 let holiday=active&&selected>=start&&selected<=end
 date=holiday?start:selected
 $('#schedule').innerHTML='<h3>'+fmt(selected)+'</h3>'+(holiday?'<p>Новогодняя подборка · 31 декабря — 2 января · от 15 000 ₽</p>'+source+cards([0,1,2,3]):'<p>Выезды пока не объявлены. Уточните у Регины, куда можно отправиться в этот день.</p><a class="pill dark" href="tours.html?date='+date+'">Выбрать направление ↗</a>')
 }
 draw()
}
if(id>=0){
 const t=trips[id];dest=id
 main.innerHTML='<article><a href="tours.html?n='+guests+'&date='+date+'">← Все маршруты</a><h1>'+t[1]+'</h1><div class="split"><div><img class="scene" src="'+id+'.webp" alt="'+t[1]+'"><p>'+t[3]+'</p><details open><summary>Что обсудить перед поездкой</summary><p>'+t[4]+'</p></details><details><summary>Как проходит бронирование?</summary><p>Отправьте пожелания Регине в Telegram. Она проверит места, сообщит условия и стоимость. Сама заявка ни к чему не обязывает.</p></details></div><aside><small>'+t[2]+'</small><h3>'+(offer(id)&&(!date||date===start)?'31 декабря — 2 января':'Даты по запросу')+'</h3>'+(offer(id)&&(!date||date===start)?'<p>Новогодняя подборка от 15 000 ₽. Цена именно для этого маршрута и наличие мест требуют уточнения.</p>'+source:'<p>Регина подберёт варианты с учётом дат, состава группы и бюджета.</p>')+'<button class="pill dark" data-ask>Уточнить условия '+arrow+'</button></aside></div>'+heading('Ещё направления','calendar','Календарь')+cards(all.filter(i=>i!==id).slice(0,3))+'</article>'
}
if(page==='about')main.innerHTML='<article><h1>Привет, я Регина</h1><div class="split"><div><p>Я турагент. Помогаю спланировать выходные в Башкирии и большие путешествия по России.</p><p>Если есть всего день, подберу экскурсию по Уфе. Если хочется уехать подальше, обсудим Алтай, Байкал или Камчатку. Начнём с ваших дат, бюджета и того, как вы любите отдыхать.</p><button class="pill dark" data-ask>Подобрать тур ↗</button><h3>Из моего канала</h3>'+[['165','Как я подбираю поездки'],['430','Лимоновский гребень с группой'],['545','Музей Нестерова в Уфе'],['556','История полярников']].map(([n,s])=>'<a class="option" href="'+channel+n+'">'+s+' ↗</a>').join('')+'</div><img class="scene" src="4.webp" alt="Уфа"></div></article>'
function ask(){
 const d=date||(offer(dest)&&dest>=0?start:'')
 show('<h3>Подобрать поездку</h3><form id="request"><label>Направление<select>'+[-1,...all].map(i=>'<option value="'+i+'" '+(i===dest?'selected':'')+'>'+(trips[i]?.[1]||'Помогите выбрать')+'</option>').join('')+'</select></label><label>Желаемая дата выезда<input type="date" min="'+today+'" value="'+d+'"></label><label>Количество гостей<input type="number" min="1" max="30" required value="'+guests+'"></label><label>Пожелания<textarea placeholder="Откуда вы едете, бюджет, вопросы…" maxlength="400"></textarea></label><button class="pill dark">Проверить заявку →</button></form>')
 $('#request').onsubmit=e=>{
 e.preventDefault()
 const [opt,day,num,note]=e.target.elements
 const message='Здравствуйте, Регина! '+(day.value===start&&+opt.value>=0&&+opt.value<4?'НОВЫЙ ГОД':'ТУР')+'\n'+opt.selectedOptions[0].text+'\nДата выезда: '+(day.value?fmt(day.value):'гибкая')+'\nГостей: '+num.value+'\n'+note.value.trim()+'\nПодскажите, пожалуйста, какие есть варианты и сколько это будет стоить?'
 e.target.hidden=true
 e.target.insertAdjacentHTML('afterend','<section id="preview"><p></p><p class="hint">Откроется черновик в Telegram. Нажмите «Отправить» в чате. Бронь подтвердит Регина.</p><a class="pill dark" target="_blank" rel="noopener">Открыть Telegram ↗</a><button class="option">Изменить</button></section>')
 $('#preview p').textContent=message
 $('#preview a').href=tg+'?text='+encodeURIComponent(message)
 $('#preview button').onclick=()=>{$('#preview').remove();e.target.hidden=false}
 }
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button')
 if(!b)return
 if(b.hasAttribute('data-pick'))pick(+b.dataset.pick)
 if(b.matches('.go'))submitSearch()
 if(b.matches('[data-ask]'))ask()
})
dialog.addEventListener('close',()=>{if(page==='tours')results()})

// Press feedback survives a quick tap, but cancels on scroll or a second finger.
let press
function release(){
 if(!press)return
 press.classList.remove('pressed')
 press=null
}
document.addEventListener('pointerdown',e=>{
 release()
 if(!e.isPrimary||e.button!==0)return
 press=e.target.closest('button:enabled,a,summary')
 if(press)press.classList.add('pressed')
})
for(const event of ['pointerup','pointercancel','blur','pagehide'])window.addEventListener(event,release,true)
document.addEventListener('click',e=>{
 const target=e.target.closest('button:enabled,a,summary')
 if(target)motion(target,[{scale:target.matches('.card')?'.98':'.94'},{scale:'1.012',offset:.65},{scale:'1'}],250)
 if(target?.matches('summary'))motion(target.nextElementSibling,[{opacity:0,translate:'0 -6px'},{opacity:1,translate:'0 0'}])
},true)

if(page==='index'){
 const hero=$('.hero')
 let origin
 hero.addEventListener('touchstart',e=>{
  origin=e.touches.length===1&&!e.target.closest('button,.search,.controls')?e.touches[0]:null
 },{passive:true})
 hero.addEventListener('touchcancel',()=>origin=null)
 hero.addEventListener('touchend',e=>{
  if(!origin)return
  const dx=e.changedTouches[0].clientX-origin.clientX
  const dy=e.changedTouches[0].clientY-origin.clientY
  origin=null
  if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.8)
   $('.controls button:'+(dx<0?'last':'first')+'-child').click()
 },{passive:true})
 $('.controls span').setAttribute('aria-live','polite')
}
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   observer.unobserve(entry.target)
   motion(entry.target,[{opacity:.3,translate:'0 16px'},{opacity:1,translate:'0 0'}],460)
  }
 })
 document.querySelectorAll('.card,.cta').forEach(el=>{
  if(el.getBoundingClientRect().top>=innerHeight)observer.observe(el)
 })
}
document.addEventListener('click',e=>{
 if(!e.target.closest('header'))closeMenu()
})
function closeMenu(){
 $('nav').classList.remove('open')
 $('#burger').setAttribute('aria-expanded','false')
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()})
