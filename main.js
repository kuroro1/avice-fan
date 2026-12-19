const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const names=['Morphling','Shadow Fiend','Invoker','Meepo','Ember Spirit','Storm Spirit'],colors=['#64eeff','#ff4924','#bd85ff','#59fac1','#ffae30','#59c4ff']
const modal=$('#modal'),body=$('#body'),sound=$('#sound')
let active=0,ctx,gain,timer,playing=false,secret=''
function beep(f,d=.5){
 if(!playing)return
 const o=ctx.createOscillator(),v=ctx.createGain(),t=ctx.currentTime
 o.connect(v);v.connect(gain);o.frequency.value=f;v.gain.setValueAtTime(.12,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.start();o.stop(t+d)
}
sound.onclick=()=>{
 if(!ctx){
 ctx=new AudioContext();gain=ctx.createGain();gain.gain.value=0;gain.connect(ctx.destination)
 for(const hz of [73.42,110,146.83,220,293.9]){
 let o=ctx.createOscillator(),v=ctx.createGain(),wave=ctx.createOscillator(),amp=ctx.createGain()
 o.frequency.value=hz;wave.frequency.value=.05+Math.random()*.2;amp.gain.value=.023;v.gain.value=.026
 wave.connect(amp);amp.connect(v.gain);o.connect(v);v.connect(gain);o.start();wave.start()
 }}
 ctx.resume();playing=!playing;gain.gain.setTargetAtTime(playing?.65:0,ctx.currentTime,.12);beep(440,2)
 sound.setAttribute('aria-pressed',playing);sound.setAttribute('aria-label',playing?'Выключить звук':'Включить звук')
}
function external(){all('a[href^=http]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})}
function show(html){
 clearTimeout(timer);body.innerHTML=html;external();if(!modal.open)modal.showModal();modal.scrollTop=0
}
$('#close').onclick=()=>modal.close()
modal.onclose=()=>{if(!modal.open){clearTimeout(timer);body.innerHTML=''}}
modal.onclick=e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left||e.clientX>modal.getBoundingClientRect().right)modal.close()}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('open'))
$('#nav').onclick=()=>{$('#menu').setAttribute('aria-expanded',false);$('#nav').classList.remove('open')}
all('.tiles').forEach(t=>{roster.forEach((h,i)=>{
 const b=document.createElement('button');b.title=names[i];b.textContent=names[i];b.onclick=()=>select(i);t.append(b)
})})
const best=[[[6928537495, 36, 2, 9, 2987, "20.12.2022", true], [4116810284, 16, 21, 15, 5148, "14.09.2018", true], [7816233339, 5, 8, 33, 1969, "26.06.2024", true]], [[6960891611, 35, 7, 16, 3408, "08.01.2023", true], [3689147950, 17, 12, 17, 4705, "20.01.2018", false], [6131773777, 16, 14, 27, 2703, "12.08.2021", true]], [[2570439045, 35, 11, 15, 3185, "14.08.2016", true], [9142155315, 34, 15, 32, 4486, "14.12.2026", true], [6475756179, 6, 11, 38, 2396, "14.03.2022", true]], [[6027397822, 30, 4, 9, 1874, "05.06.2021", true], [5453193007, 12, 10, 15, 4336, "04.06.2020", true], [4821271434, 19, 6, 21, 2660, "08.06.2019", true]], [[2995079511, 40, 6, 17, 2228, "13.02.2017", true], [8481364746, 24, 10, 32, 4664, "26.09.2025", true], [8481364746, 24, 10, 32, 4664, "26.09.2025", true]], [[2647924058, 43, 4, 14, 1915, "16.09.2016", true], [5855195656, 19, 10, 13, 4377, "25.02.2021", true], [2098438705, 10, 17, 33, 3538, "23.01.2016", false]]] 
function records(i){
 const pad=n=>String(n).padStart(2,'0')
 $('#records').innerHTML=best[i].map(([id,k,d,a,time,date,win],n)=>{
 const mins=Math.floor(time/60)+':'+pad(time%60)
 return '<a href="https://www.opendota.com/matches/'+id+'"><small>'+['Больше всего убийств','Самая долгая игра','Больше всего помощи'][n]+' ↗</small><strong>'+[k,mins,a][n]+'</strong><span>'+date+' · '+(win?'Победа':'Поражение')+'</span><span>'+k+' / '+d+' / '+a+' · '+mins+'</span></a>'
 }).join('')
}
function select(i){
 records(i)
 active=i;const a=roster[i]
 document.documentElement.style.setProperty('--glow',colors[i])
 all('.tiles').forEach(t=>[...t.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i)))
 $('#loadout').innerHTML='<div><h3>'+names[i]+'</h3><p>'+a.games+' игр · '+a.wins+' побед · '+(a.wins*100/a.games).toFixed(1)+'% WR</p><div class="links"><a href="https://www.opendota.com/matches/'+a.match+'/cosmetics">Матч от '+a.date+' ↗</a></div></div><div class="items">'+a.items.map(([id,n])=>'<div><img loading="lazy" src="assets/'+id+'.png" alt="">'+n+'</div>').join('')+'</div>'
 external();beep([440,220,554,330,294,370][i],1.3)
}
select(0)
function video(i){
 const clip=clips[i]?.[0],url=clip||'https://www.twitch.tv/avice',host=location.hostname
 const src=(clip?'https://clips.twitch.tv/embed?clip='+clip.split('/').pop():'https://player.twitch.tv/?channel=avice')+'&parent='+host+'&autoplay=false'
 if(playing)sound.click()
 if(!host){window.open(url,'_blank','noopener');return}
 show('<iframe title="Twitch Avice" allowfullscreen allow="autoplay; fullscreen" src="'+src+'"></iframe><div class="links"><a href="'+url+'">Открыть на Twitch ↗</a><a href="https://www.twitch.tv/avice/videos">Записи стримов ↗</a></div>')
}
$('#watch').onclick=()=>video(-1)
;['Гайд на Морфа','Бинды на Meepo','Avice rage mode'].forEach((n,i)=>{
 let b=document.createElement('button');b.innerHTML='<img loading="lazy" src="assets/clip'+i+'.jpg" alt=""><b>▶</b>'+n;b.onclick=()=>video(i);$('#videos').append(b)
})
const jokes=[
 ['Школьник в автобусе','Twitch','LongCrackyPelicanAMPTropPunch-XjTBdWvc8_S5hdaQ'],
 ['Про баранов','YouTube','Bbi-uSmQicA'],
 ['Анекдот 30','Twitch','FuriousPlausibleAsparagusRickroll-KO73f6imGUSRht6p'],
 ['Avice рассказал анекдот','YouTube','vSyfyUpL1x4']]
let bag=[],lastJoke=-1
function randomJoke(){
 if(!bag.length){
 bag=jokes.map((_,i)=>i)
 for(let i=bag.length-1;i>0;i--){let k=Math.floor(Math.random()*(i+1));[bag[k],bag[i]]=[bag[i],bag[k]]}
 if(bag.at(-1)===lastJoke)bag.unshift(bag.pop())
 }
 lastJoke=bag.pop()
 const [title,network,id]=jokes[lastJoke],yt=network==='YouTube'
 const url=(yt?'https://www.youtube.com/watch?v=':'https://clips.twitch.tv/')+id
 const src=yt?'https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1':'https://clips.twitch.tv/embed?clip='+id+'&parent='+location.hostname+'&autoplay=true'
 if(playing)sound.click()
 const web=['http:','https:'].includes(location.protocol)
 show('<div class="label">Анекдот от Avice</div><h3>'+title+'</h3>'+(web?'<iframe title="Анекдот Avice" allow="autoplay; fullscreen" src="'+src+'"></iframe>':'<p>Запись со стрима · '+network+'</p>')+'<div class="links"><a class="gold" href="'+url+'">▶ Смотреть на '+network+' ↗</a><button id="again" class="outline">⚄ Ещё анекдот</button></div>')
 $('#again').onclick=randomJoke
}
all('.joke').forEach(b=>b.onclick=randomJoke)
const memes=[[3465,'Гринд. Винстрик.'],[3453,'Ура, ММ без дилея'],[3447,'Надеюсь, подвигаем'],[3431,'Гринд рейтинга'],[3466,'Второсортный стример'],[3469,'Пять часов Дотки'],[3385,'Инэт ожил'],[3340,'Победный ужин'],[3461,'БУЭЭЭ'],[3445,'Только проснулся'],[3386,'Буээээээээ'],[3419,'Фу, стрим']]
let page=0
function meme(i){
 const [id,n]=memes[i]
 show('<div class="fullmeme"><img alt="'+n+'" src="assets/'+id+'.jpg"></div><div class="links"><button id="left" aria-label="Предыдущий мем">←</button><a href="https://t.me/aviciixd/'+id+'">'+n+' ↗</a><button id="right" aria-label="Следующий мем">→</button></div>')
 $('#left').onclick=()=>meme((i+11)%12);$('#right').onclick=()=>meme((i+1)%12)
}
function wall(n){
 page=(n+4)%4;$('#page').textContent=(page+1)+' / 4'
 $('#memeWall').innerHTML=memes.slice(page*3,page*3+3).map(([id,name])=>'<button><img loading="lazy" src="assets/'+id+'.jpg" alt="">'+name+'</button>').join('')
 all('#memeWall button').forEach((b,i)=>b.onclick=()=>meme(page*3+i))
}
wall(0)
$('#mprev').onclick=()=>wall(page-1);$('#mnext').onclick=()=>wall(page+1)
$('#credits').onclick=()=>show('<h3>Источники</h3><p>Фан-сайт. Dota 2, герои и иконки предметов принадлежат Valve. Окружение — AI-иллюстрация. Модели и анимации сделаны по записям профиля и примерочной Dota 2. Видео и мемы — с каналов Avice. Фото коллекции — Avice × Prince.</p><div class="links"><a href="https://www.vscl.ru/player/8650/avice">ВСЛ ↗</a><a href="https://www.opendota.com/players/191734430/heroes">OpenDota ↗</a><a href="https://cyberscore.live/players/avice/">CyberScore ↗</a><a href="https://t.me/aviciixd">Telegram ↗</a><a href="https://www.twitch.tv/avice">Twitch ↗</a></div><p>Подсказка для своих — набери 666 на клавиатуре.</p>')
window.addEventListener('keydown',e=>{
 if(modal.open||e.ctrlKey||e.altKey||e.metaKey)return
 secret=(secret+e.key).slice(-3)
 if(secret==='666'){window.focusHero(4);secret='';select(1);show('<h3>Винстрик 666</h3><p>Отец в лобби. Пора включать rage mode.</p><button class="gold" id="rage">Смотреть клип ▶</button>');$('#rage').onclick=()=>video(2)}
 if(scrollY<innerHeight){
 if(e.key==='ArrowRight')$('#next').click()
 if(e.key==='ArrowLeft')$('#prev').click()
 if(e.key==='Escape')$('#reset').click()
 }
})
function game(){
 show('<h3>Поймай волну</h3><p id="score">Жми, когда поле станет бирюзовым. Фальстарт добавит 500 мс к попытке.</p><button id="target">Начать</button><p class="note" id="record"></p>')
 let scores=[],phase=0,start,penalty=0,record
 const target=$('#target'),score=$('#score')
 try{record=Number(localStorage.aviceBest)}catch{}
 const best=()=>$('#record').textContent=record?'Личный рекорд — '+record+' мс':''
 best()
 function wait(){
 phase=1;target.className='';target.textContent='Жди волну…'
 timer=setTimeout(()=>{phase=2;target.className='go';target.textContent='Жми!';start=performance.now()},1400+Math.random()*2400)
 }
 function hit(){
 if(!phase){if(scores.length===5)scores=[];score.textContent='Попытка '+(scores.length+1)+' из 5';wait();return}
 if(phase===1){clearTimeout(timer);penalty+=500;score.textContent='Рано! Штраф +'+penalty+' мс';wait();return}
 scores.push(Math.round(performance.now()-start)+penalty);penalty=0;phase=0;beep(660);target.className=''
 score.textContent=scores.join(' · ')+' мс';target.textContent='Следующая волна'
 if(scores.length===5){
 const avg=Math.round(scores.reduce((a,b)=>a+b)/5);target.textContent=avg+' мс в среднем · Ещё раз'
 if(!record||avg<record){record=avg;try{localStorage.aviceBest=avg}catch{}best()}
 }}
 target.onpointerdown=e=>{if(e.button===0)hit()};target.onclick=e=>{if(!e.detail)hit()};target.focus()
}
all('.play').forEach(b=>b.onclick=game)
external()


const press='https://www.cybersport.ru/tags/dota-2/'
const seasons=[
 [11,'By_Owl Team','Встреча с meLes',['Koma','Avice','meLes','Нексюша','by_Owl'],'Капитаном была Юлия by_Owl Ивлева. С офлейнером meLes Артём познакомился прямо на турнире. Позже он вспоминал, что с новым тиммейтом ему было труднее открыто обсуждать ошибки, чем с давними друзьями.',press+'by-owl-i-koma-sygrayut-v-odnoi-komande-na-betboom-streamers-battle-kh-dinamo-11'],
 [12,'By_Owl Team','Чемпион и MVP',['Koma','Avice','blindzone','rostikfacekid','by_Owl'],'После поражения от Rostik Team в верхней сетке пятёрка выбила Travoman Team и снова встретилась с Rostik в гранд-финале. Уступая 0:2, команда выиграла три карты подряд. Артём забрал MVP турнира.',press+'avice-priznan-samym-tsennym-igrokom-betboom-streamers-battle-x-dinamo-12'],
 [14,'Avice Team','Капитан и мидер',['Koma','Avice','blindzone','rostikfacekid','Iceicell'],'Артём собрал под своим тегом четвёрку из чемпионского состава. На пятой позиции с ними играла Елизавета Iceicell Артёмова. Команда закончила турнир на четвёртом месте.',press+'koma-i-by-owl-sygrayut-v-komande-avice-na-betboom-streamers-battle-15'],
 [15,'Avice Team','Замена перед стартом',['Koma','Avice','blindzone','rostikfacekid','ddeni'],'В анонсе пятёрка повторяла чемпионский состав 12-го сезона. Перед стартом вместо by_Owl в команду вошёл ddeni. В группе Avice Team выбила Solo Team, а в нижней сетке плей-офф уступила Cake Team.','https://www.cybersport.ru/matches/dota-2/10098399']
]
function team(n){
 const [season,title,story,five,desc,url]=seasons[n]
 all('.seasons button').forEach((b,j)=>b.setAttribute('aria-pressed',j===n))
 $('#teamcard').innerHTML='<div><h3>'+title+'</h3><strong>'+story+'</strong><p>'+desc+'</p><div class="links"><a href="'+url+'">Сезон '+season+' на Cybersport.ru ↗</a></div></div><ol>'+five.map((name,k)=>'<li class="'+(k===1?'mid':'')+'"><span>'+['Керри','Мид','Офлейн','Поддержка','Полная поддержка'][k]+'</span><b>'+name+'</b></li>').join('')+'</ol>'
 external()
}
seasons.forEach(([season],i)=>{const b=document.createElement('button');b.textContent='Сезон '+season;b.onclick=()=>team(i);$('.seasons').append(b)})
team(1)
