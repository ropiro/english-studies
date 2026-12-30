'use strict';
const reading=(()=>{
  const host=document.getElementById('reading');
  const sheets=document.getElementById('sheets');
  let active, observer, sound, playing, sequence, sections=[];
  const title=document.title;
  const aliases=JSON.parse(host.dataset.aliases);
  const bookmark='english.reading.last-section'+(document.getElementById('back')?'.special':'');
  const position=document.getElementById('last-read');
  // Legacy manuscripts have one explanation and one analysis per topic.
  // Move the existing nodes, keeping every fragment and every audio player.
  for(const examples of host.querySelectorAll('.edition[data-kind="analysis"]')){
    const lesson=document.getElementById('read-'+examples.id.slice(9));
    const blocks=lesson.querySelectorAll('.reading-block');
    const parts=examples.querySelectorAll('.reading-block');
    if(blocks.length!==parts.length||!blocks.length)continue;
    const menu=lesson.querySelector('.chapter-list');
    for(const select of examples.querySelectorAll('.topic-choice')){
      const existing=menu.querySelector(select.matches('.recap-choice')?'.recap-choice':'.topic-choice:not(.recap-choice)');
      if(existing)existing.append(...Array.from(select.children).slice(1));
      else menu.prepend(select);
    }
    parts.forEach((part,i)=>{
      const block=blocks[i];
      block.querySelector('.after-text')?.remove();
      part.querySelector('.theory-back')?.remove();
      const section=part.querySelector('.passage');
      section.classList.add('attached-example');
      section.querySelector('h3').textContent='Разбор';
      if(!i){
        const anchor=document.createElement('div');
        anchor.id=examples.id;
        examples.removeAttribute('id');
        anchor.className='first-example';
        anchor.tabIndex=-1;
        anchor.append(...part.childNodes);
        block.append(anchor);
      }else block.append(...part.childNodes);
    });
    const oldMenu=examples.querySelector('.contents');
    const alias=document.createElement('span');
    alias.id=oldMenu.id;
    menu.prepend(alias);
    examples.remove();
  }
  // These chapters are read in two continuous passes. Move the original content
  // (including its search targets, notes and controls) into one reading block.
  for(const spelling of host.querySelectorAll('.edition[data-lecture][data-part=spelling],#read-read-consonants[data-lecture],#read-vowel-spelling[data-lecture]')){
    const readingFirst=spelling.id==='read-read-consonants';
    if([...spelling.querySelectorAll('.reading-block')].some(b=>b.querySelectorAll('.worked').length!==1))continue;
    spelling.classList.add('long-lecture');
    const blocks=Array.from(spelling.querySelectorAll('.reading-block'));
    const first=blocks[0], next=blocks.at(-1).querySelector('.after-text');
    const examples=first.querySelector('.first-example');
    const menu=spelling.querySelector('.chapter-list');
    const topics=Array.from(menu.querySelectorAll('.section-jump'));
    function part(id,title){
      const section=document.createElement('section');
      section.className='passage spelling-part';
      section.id=id;
      const heading=document.createElement('h3');
      heading.tabIndex=-1;
      heading.textContent=title;
      section.append(heading);
      return section;
    }
    function jump(target,label,topic){
      const link=document.createElement('a');
      link.href='#'+target.id;
      link.className=topic?'spelling-pair':'chapter-jump';
      link.textContent=label;
      if(topic)link.setAttribute('aria-label',label+' · '+topic);
      return link;
    }
    const theory=part('theory-'+spelling.id.slice(5),'Теория');
    const analysis=part(examples.id,'Разбор');
    examples.replaceWith(...examples.childNodes);
    const bar=spelling.querySelector('.chapters-nav');
    const links=document.createElement('div');
    links.className='reading-links';
    const order=readingFirst?[analysis,theory]:[theory,analysis];
    for(const node of order)links.append(jump(node,node.firstChild.textContent));
    bar.querySelector('.contents').before(links);
    // A single list of topics follows the current part of the lecture.
    topics.forEach(link=>link.dataset.rule=link.hash);
    blocks.forEach((block,i)=>{
      const rule=block.querySelector('.passage');
      const [worked,...more]=rule.querySelectorAll('.worked');
      const heading=rule.querySelector('h3');
      const title=heading.textContent;
      heading.setAttribute('aria-level','4');
      worked.dataset.other=rule.id;
      rule.dataset.other=worked.id;
      for(const sub of rule.querySelectorAll('h4'))sub.setAttribute('aria-level','5');
      worked.classList.add('passage');
      worked.prepend(heading.cloneNode(true));
      worked.append(...more);
      analysis.append(worked);
      rule.append(jump(worked,'К разбору',title));
      worked.append(jump(rule,'К теории',title));
      theory.append(rule);
      topics[i].dataset.reading='#'+worked.id;
      if(i)block.remove();
    });
    first.querySelector('.after-text')?.remove();
    first.append(...order);
    if(next)first.append(next);
    // On reload a browser can restore a pixel offset calculated before the
    // final font metrics. Long sections amplify the error on narrow screens.
    const initial=document.getElementById(location.hash.slice(1));
    if(initial?.closest('.spelling-part'))window.addEventListener('pageshow',()=>{
      document.fonts.ready.then(()=>requestAnimationFrame(()=>{
        if(active===spelling&&!host.hidden&&location.hash==='#'+initial.id)initial.scrollIntoView({block:'start'});
      }));
    },{once:true});
  }
  // A demonstration stays with its own paragraph in reading and print order.
  for(const demo of host.querySelectorAll('.worked > .study.compare,.attached-example > .study.compare')){
    const paragraph=demo.previousElementSibling;
    if(!paragraph?.matches('p:not(.principle)'))continue;
    const pair=document.createElement('div');
    pair.className='explained-example';
    paragraph.before(pair);
    pair.append(paragraph,demo);
  }
  // A rule may have several worked examples. Remember the one last read.
  const pairedQuestions=new Map(), latestExample=new Map();
  for(const heading of host.querySelectorAll('h4[data-rule-heading]')){
    const rule=document.getElementById(heading.dataset.ruleHeading);
    if(!rule)continue;
    pairedQuestions.set(heading,rule);
    if(!pairedQuestions.has(rule))pairedQuestions.set(rule,heading);
  }
  const guide=document.getElementById('alphabet');
  const letters=guide?.querySelectorAll('.letter-entry')||[];
  function chooseLetter(target){
    const entry=target.closest('.letter-entry');
    for(const row of letters)row.hidden=row!==entry;
    for(const link of guide.querySelectorAll('.letter-list a')){
      if(link.hash==='#'+target.id)link.setAttribute('aria-current','true');
      else link.removeAttribute('aria-current');
    }
    guide.querySelector('h2').textContent=entry?'Английский алфавит · '+target.id.slice(-1).toUpperCase():'Английский алфавит';
    const back=guide.querySelector('.outline-return');
    back.href=entry?'#alphabet':'#catalog';
    back.textContent=entry?'← К алфавиту':'← К программе';
    if(entry)remember(target);
  }
  // Keep old question links and saved positions in continuous reading mode.
  const groups=new WeakMap();
  for(const passage of host.querySelectorAll('.edition[data-lecture] .passage')){
    const parts=Array.from(passage.querySelectorAll(':scope > .explanation-part'));
    if(parts.length<2||parts.some(part=>!part.nextElementSibling?.matches('.worked,.first-example')))continue;
    groups.set(passage,parts);
    for(const part of parts){
      if(!part.id)part.id=passage.id+'-question-'+part.dataset.question;
      part.tabIndex=-1;
    }
  }
  function questionName(part){
    const heading=part.querySelector(':scope > h4')||part.nextElementSibling.querySelector('h4');
    if(heading)return heading.textContent;
    const index=groups.get(part.parentElement).indexOf(part)+1;
    return part.parentElement.querySelector('h3').textContent+' · '+index;
  }
  let saved=null;
  function showBookmark(node){
    if(!position||!node||!host.contains(node)||!node.matches('.edition,.passage,.passage h4[id],.letter-entry h4[id],.explanation-part[id]'))return;
    const chapter=node.closest('.edition');
    const label=node.matches('.explanation-part')?questionName(node):node.matches('h4')?node.textContent:
      node.matches('.attached-example')?node.closest('.reading-block').querySelector('h3').textContent+' · Разбор':node.querySelector('h2,h3').textContent;
    const link=position.querySelector('a');
    link.href='#'+node.id;
    const part=node.closest('.spelling-part');
    const prefix=part?(part===node?chapter.querySelector('h2'):part.querySelector('h3')).textContent+' · ':'';
    link.textContent=prefix+label+' →';
    position.querySelector('span').textContent=chapter===guide?'Продолжить · Алфавит':'Продолжить · Лекция';
    position.hidden=node.id==='read-lexeme';
  }
  try{
    saved=localStorage.getItem(bookmark);
    if(saved)showBookmark(document.getElementById(saved)||document.getElementById(aliases[saved]));
  }catch{}
  function remember(node){
    if(node.id===saved)return;
    saved=node.id;
    try{localStorage.setItem(bookmark,saved);}catch{}
    showBookmark(node);
  }
  function mark() {
    if (!active || host.hidden) return;

    const top=Math.ceil(parseFloat(getComputedStyle(active).scrollMarginTop))+10;
    const shown=sections.filter(section=>section.getClientRects().length);
    if(!shown.length)return;
    const visible=shown.filter(section=>section.getBoundingClientRect().top<=top);
    const target=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4 ? shown.at(-1) : visible.at(-1);
    remember(target||(active.querySelector('.reading-block')===sections[0].closest('.reading-block')?active:sections[0]));
    const prev=active.querySelector('[aria-current="location"]');
    const current=visible.findLast(el=>el.matches('.passage:not(.attached-example),[data-major]'))||sections[0];
    if(active.classList.contains('long-lecture')){
      const part=current.closest('.spelling-part');
      const mode=part.id.startsWith('analysis-')?'reading':'rule';
      if(active.dataset.mode!==mode){
        for(const link of active.querySelectorAll('[data-rule][data-reading]'))link.setAttribute('href',link.dataset[mode]);
        active.dataset.mode=mode;
      }
      const question=visible.at(-1);
      const opposite=pairedQuestions.get(question);
      if(opposite&&question.dataset.ruleHeading)latestExample.set(opposite,question);
      for(const link of active.querySelectorAll('.reading-links a')){
        const match=link.textContent===part.querySelector('h3').textContent;
        if(match)link.setAttribute('aria-current','true');
        else link.removeAttribute('aria-current');
        // Keep the same subject when jumping from a passage to its counterpart.
        const paired=current.dataset.other;
        const id=opposite?(match?question.id:(latestExample.get(question)||opposite).id):
          paired?(match?current.id:paired):
          link.textContent==='Теория'?'theory-'+active.id.slice(5):'analysis-'+active.id.slice(5);
        if(link.hash!=='#'+id)link.setAttribute('href','#'+id);
      }
    }
    const next=current&&active.querySelector('.chapter-list a[href="#'+current.id+'"]');
    if(prev===next)return;
    prev?.removeAttribute('aria-current');
    next?.setAttribute('aria-current','location');
  }
  host.addEventListener('toggle',event=>{
    if(!event.target.matches('.contents[open]'))return;
    const panel=event.target.querySelector('.chapter-list');
    const current=panel.querySelector('[aria-current="location"]');
    panel.scrollTop=current&&current.offsetTop>panel.clientHeight-64?current.offsetTop-panel.clientHeight/3:0;
  },true);
  // Decode the same MP3 as the listening exercise. Time zero includes leading silence.
  let segment, audioContext, pendingGate;
  const gateBuffers=new Map();
  function resetGate(){
    const request=pendingGate;
    pendingGate=null;
    if(request){
      if(!request.button.matches('.ipa-piece'))request.button.textContent=request.label;
      request.button.setAttribute('aria-pressed','false');
    }
  }
  function stopSegment(){
    if(!segment)return;
    const {source,button,started,label='Слушать участок'}=segment;
    segment=null;
    source.onended=null;
    if(started)source.stop();
    if(!button.matches('.ipa-piece'))button.textContent=label;
    button.setAttribute('aria-pressed','false');
  }
  // 6 ms Hann window, zero padded to 512 samples at 24 kHz. Return power by bin.
  function spectrum(samples,centre){
    const re=new Float64Array(512), im=new Float64Array(512);
    for(let i=0;i<144;i++){
      let j=0;
      for(let k=i,b=0;b<9;k>>=1,b++)j=2*j+(k&1);
      re[j]=(samples[centre+i-72]||0)*(.5-.5*Math.cos(2*Math.PI*i/143));
    }
    for(let half=1;half<512;half*=2){
      for(let i=0;i<half;i++){
        const c=Math.cos(Math.PI*i/half),s=-Math.sin(Math.PI*i/half);
        for(let j=i;j<512;j+=2*half){
          const k=j+half,r=c*re[k]-s*im[k],t=s*re[k]+c*im[k];
          re[k]=re[j]-r; im[k]=im[j]-t;
          re[j]+=r; im[j]+=t;
        }
      }
    }
    for(let i=0;i<=171;i++)re[i]=re[i]*re[i]+im[i]*im[i];
    return re;
  }
  function drawTrace(canvas,data,start,end,peak){
    const width=Math.max(254,Math.floor(canvas.getBoundingClientRect().width));
    const left=39,w=width-left-20,top=113,h=171;
    canvas.width=width*2;canvas.height=624;
    const ctx=canvas.getContext('2d');
    ctx.scale(2,2);
    ctx.font='12px Arial, sans-serif';
    ctx.fillStyle='#25242a';
    ctx.fillText('Амплитуда',left,14);
    ctx.fillText('Частота, кГц',left,103);
    ctx.textAlign='right';
    for(let k=0;k<=8;k+=2)ctx.fillText(k,left-8,top+h-k*h/8+4);
    ctx.fillText('0',left-8,54);
    const image=ctx.createImageData(w,h);
    const pos=x=>start+Math.floor((end-start)*x/w);
    ctx.fillStyle='#14485b';
    ctx.fillRect(left,50,w,.5);
    for(let x=0;x<w;x++){
      const i=pos(x),j=Math.max(i+1,pos(x+1));
      let low=1,high=-1;
      for(let a=Math.max(start,i-1);a<j;a++){low=Math.min(low,data[a]);high=Math.max(high,data[a]);}
      ctx.fillRect(left+x,50-high*31/peak,1,Math.max(1,(high-low)*31/peak));
      const bins=spectrum(data,(i+j)>>1);
      for(let y=0;y<h;y++){
        const at=4*((h-1-y)*w+x);
        // Same fixed scale in all views, roughly -75 to -15 dBFS.
        const level=Math.min(1,Math.max(0,(10*Math.log10(bins[y]/1280+1e-12)+75)/60));
        image.data[at]=249-234*level;
        image.data[at+1]=248-200*level;
        image.data[at+2]=245-176*level;
        image.data[at+3]=255;
      }
    }
    ctx.save();ctx.setTransform(1,0,0,1,0,0);
    const temp=document.createElement('canvas');
    temp.width=w;temp.height=h;
    temp.getContext('2d').putImageData(image,0,0);
    ctx.drawImage(temp,2*left,2*top,2*w,2*h);
    ctx.restore();
    const divisions=w>390?5:2;
    ctx.textAlign='center';
    ctx.fillText('мс',14,304);
    for(let k=0;k<=divisions;k++){
      const x=left+k*w/divisions;
      ctx.fillStyle='rgba(35,42,52,.18)';
      ctx.fillRect(x,18,1,64);ctx.fillRect(x,top,1,h+5);
      ctx.fillStyle='#25242a';
      ctx.fillText(Math.round(pos(x-left)/24),x,304);
    }
  }
  async function showTrace(box){
    if(box.dataset.loading)return;
    box.dataset.loading='1';
    const view=box.querySelector('.trace-view'), canvas=view.querySelector('canvas');
    const status=box.querySelector('.audio-status'),fallback=status.textContent;
    let note=fallback;
    try{
      const decoder=new OfflineAudioContext(1,1,24000);
      const urls=[box.dataset.trace,box.dataset.second].filter(Boolean);
      const items=await Promise.all(urls.map(async url=>{
        const response=await fetch(url);
        if(!response.ok)throw Error('Missing recording');
        const clip=await decoder.decodeAudioData(await response.arrayBuffer());
        const samples=clip.getChannelData(0);
        const peak=samples.reduce((m,x)=>Math.max(m,Math.abs(x)),.001);
        return {clip,samples,peak};
      }));
      let {clip,samples,peak}=items[0];
      // Manual windows use a shared time scale. Named windows follow the sound.
      const end=Math.min(...items.map(item=>item.samples.length)),limit=Math.floor(end/24);
      const range=view.querySelector('input'),out=view.querySelector('output'),playPart=view.querySelector('.slice');
      let span=0,from=0,to=end,frame=0;
      view.hidden=false;
      function update(){
        const ms=span?Number(range.value):0;
        from=ms*24;
        to=span?from+span*24:end;
        range.setAttribute('aria-valuetext',ms+' мс');
        out.textContent=ms+'–'+Math.round(to/24)+' мс'+(span?' ('+span+' мс)':'');
        cancelAnimationFrame(frame);
        frame=requestAnimationFrame(()=>{if(canvas.offsetWidth)drawTrace(canvas,samples,from,to,peak);});
      }
      const presets=view.querySelectorAll('[data-window]');
      let selected=null,which=0;
      function chooseWindow(button){
        selected=button;
        for(const other of presets)other.setAttribute('aria-pressed',String(other===button));
        if(!button)return;
        span=Number(button.dataset.width.split(',')[which]);
        range.parentElement.hidden=false;
        range.max=limit-span;
        range.value=button.dataset.window.split(',')[which];
        for(const b of view.querySelectorAll('[data-span]'))b.setAttribute('aria-pressed',String(Number(b.dataset.span)===span));
      }
      for(const b of presets){
        b.disabled=b.dataset.window.split(',').some((t,i)=>Number(t)+Number(b.dataset.width.split(',')[i])>limit);
        b.onclick=()=>{stop();chooseWindow(b);update();};
      }
      range.addEventListener('input',()=>{stop();chooseWindow(null);update();});
      for(const b of view.querySelectorAll('[data-span]'))b.onclick=()=>{
        stop();
        chooseWindow(null);
        const centre=span?(from+to)/48:limit/2;
        span=Number(b.dataset.span);
        range.parentElement.hidden=!span;
        range.max=limit-span;
        range.value=Math.round(centre-span/2);
        for(const other of view.querySelectorAll('[data-span]'))other.setAttribute('aria-pressed',String(other===b));
        update();
      };
      const recordings=view.querySelectorAll('[data-recording]');
      function selectRecording(b){
        which=Number(b.dataset.recording);
        ({clip,samples,peak}=items[which]);
        if(selected)chooseWindow(selected);
        for(const other of recordings)other.setAttribute('aria-pressed',String(other===b));
        note=b.textContent+' — '+b.dataset.description;
        canvas.setAttribute('aria-label',note);
        status.textContent=note;
        update();
      }
      if(recordings.length){
        selectRecording(recordings[0]);
        for(const b of recordings)b.onclick=()=>{stop();selectRecording(b);};
      }
      playPart.onclick=()=>{
        const same=segment?.button===playPart;
        function failed(){
          if(segment?.button===playPart)stopSegment();
          status.textContent=note+' Воспроизведение участка недоступно.';
        }
        stop();
        if(same)return;
        try{
          audioContext??=new AudioContext();
          const source=audioContext.createBufferSource();
          source.buffer=clip;
          source.connect(audioContext.destination);
          segment={source,button:playPart,started:false};
          source.onended=()=>{if(segment?.source===source)stopSegment();};
          playPart.setAttribute('aria-pressed','true');
          playPart.textContent='Стоп';
          audioContext.resume().then(()=>{
            if(segment?.source!==source)return;
            source.start(0,from/24000,(to-from)/24000);
            segment.started=true;
          }).catch(()=>{if(segment?.source===source)failed();});
        }catch{failed();}
      };
      new ResizeObserver(update).observe(canvas);
      update();
    }catch{
      view.hidden=true;
      status.textContent=fallback+' График недоступен.';
      delete box.dataset.loading;
    }
  }
  // Play a bounded portion of the very same decoded recording.
  async function playGate(button){
    const same=pendingGate?.button===button||segment?.button===button;
    stop();
    if(same)return;
    const url=button.closest('.voice-row').querySelector('.play').dataset.sound;
    const status=button.closest('.speech-sample,figure').querySelector('.audio-status');
    const req={button,label:button.textContent};
    status.textContent='';
    pendingGate=req;
    if(!button.matches('.ipa-piece'))button.textContent='Стоп';
    button.setAttribute('aria-pressed','true');
    try{
      audioContext??=new AudioContext();
      const ready=audioContext.resume();
      if(!gateBuffers.has(url)){
        const promise=fetch(url).then(r=>{
          if(!r.ok)throw Error('audio unavailable');
          return r.arrayBuffer();
        }).then(bytes=>audioContext.decodeAudioData(bytes))
          .catch(e=>{gateBuffers.delete(url);throw e;});
        gateBuffers.set(url,promise);
      }
      const [buffer]=await Promise.all([gateBuffers.get(url),ready]);
      if(pendingGate!==req)return;
      const start=Number(button.dataset.gateStart)/1000;
      const end=Number(button.dataset.gateEnd)/1000;
      if(!(end>start&&start>=0&&end<=buffer.duration+.002))throw Error('invalid listening interval');
      const duration=Math.min(end,buffer.duration)-start;
      const source=audioContext.createBufferSource(), gain=audioContext.createGain();
      source.buffer=buffer;
      source.connect(gain);gain.connect(audioContext.destination);
      const now=audioContext.currentTime, fade=Math.min(.008,duration/3);
      gain.gain.setValueAtTime(0,now);
      gain.gain.linearRampToValueAtTime(1,now+fade);
      gain.gain.setValueAtTime(1,now+duration-fade);
      gain.gain.linearRampToValueAtTime(0,now+duration);
      segment={source,button,started:false,label:req.label};
      pendingGate=null;
      source.onended=()=>{if(segment?.source===source)stopSegment();};
      source.start(now,start,duration);
      segment.started=true;
    }catch{
      if(pendingGate!==req&&segment?.button!==button)return;
      resetGate();stopSegment();
      status.textContent='Участок не воспроизвёлся. Можно открыть запись целиком.';
    }
  }
  let pitchFrame;
  function stop(){
    cancelAnimationFrame(pitchFrame);
    playing?.closest('.voice-row')?.querySelector('.phrase-current')?.classList.remove('phrase-current');
    playing?.closest(".voice-row")?.querySelector(".pitch-now")?.setAttribute("visibility","hidden");
    resetGate();
    stopSegment();
    if(sound){
      sound.onended=null;
      sound.pause();
      sound=null;
    }
    if(playing){
      playing.querySelector('.play-text').textContent=playing.closest('.gated-row')?'Целиком':'Слушать';
      playing.setAttribute('aria-pressed','false');
      playing=null;
    }
    if(sequence)sequence.textContent='Слушать подряд';
    sequence=null;
  }
  function play(button,all=null){
    const same=playing===button;
    stop();
    if(same&&!all)return;
    sequence=all;
    if(all)all.textContent='Остановить';
    playing=button;
    const group=button.closest('.speech-sample,figure');
    const status=group.querySelector('.audio-status');
    status.textContent='';
    sound=new Audio(button.dataset.sound);
    const current=sound;
    const cursor=button.closest('.voice-row')?.querySelector('.pitch-now');
    if((cursor||button.closest('.speech-sample'))&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      const phrases=button.closest('.voice-row').querySelectorAll('[data-phrase-start],[data-ipa-start]');
      let active=-1;
      function tick(){
        if(current!==sound||current.ended)return;
        if(current.duration>0){
          if(phrases.length){
            let i=0;
            while(i+1<phrases.length&&Number(phrases[i+1].dataset.phraseStart??phrases[i+1].dataset.ipaStart)<=current.currentTime*1000)i++;
            if(i!==active){
              phrases[active]?.classList.remove('phrase-current');
              phrases[i].classList.add('phrase-current');
              active=i;
            }
          }
          cursor?.setAttribute('transform','translate('+300*current.currentTime/current.duration+' 0)');
          cursor?.setAttribute('visibility','visible');
        }
        pitchFrame=requestAnimationFrame(tick);
      }
      tick();
    }
    button.setAttribute('aria-pressed','true');
    button.querySelector('.play-text').textContent='Стоп';
    const list=Array.from(group.querySelectorAll('.play:not([hidden])'));
    group.querySelectorAll('[data-point]').forEach(point=>{
      point.classList.toggle('selected',list[Number(point.dataset.point)]===button);
    });
    const next=list[list.indexOf(button)+1];
    sound.onended=()=>{
      if(all&&next)setTimeout(()=>{if(sound===current)play(next,all);},560);
      else stop();
    };
    sound.play().catch(()=>{
      if(sound!==current)return;
      stop();
      status.textContent='Запись не воспроизвелась. ';
      const a=document.createElement('a');
      a.href=button.dataset.sound;
      a.textContent='Открыть MP3';
      status.append(a);
    });
  }
  host.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button)return;
    if(button.matches('.ipa-toggle')){
      const panel=button.nextElementSibling;
      panel.hidden=!panel.hidden;
      button.setAttribute('aria-expanded',String(!panel.hidden));
      return;
    }
    if(button.matches('.copy-recap')){
      const card=button.closest('.recap');
      const source=card.querySelector('.recap-body');
      const status=card.querySelector('[role=status]');
      const selectNote=()=>{
        const range=document.createRange();
        range.selectNodeContents(source);
        const selection=window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent='Текст выделен. Выберите «Копировать».';
      };
      status.textContent='';
      if(navigator.clipboard?.writeText){
        navigator.clipboard.writeText(source.innerText).then(()=>{status.textContent='Скопировано';},selectNote);
      }else selectNote();
      return;
    }
    const box=button.closest('figure');
    if(button.matches('[data-head],[data-work]')){
      button.closest('[role=group]').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===button)));
      const key=box.querySelector('[data-head][aria-pressed=true]').dataset.head+
        box.querySelector('[data-work][aria-pressed=true]').dataset.work;
      box.querySelectorAll('[data-pair]').forEach(x=>x.hidden=x.dataset.pair!==key);
    }else if(button.matches('.compare-all')){
      stop();
      const all=box.classList.toggle('show-all');
      button.setAttribute('aria-pressed',String(all));
      button.textContent=all?'Вернуться к одному':'Сравнить все';
      const current=box.querySelector('[data-variant][aria-pressed=true]').getAttribute('aria-controls');
      box.querySelectorAll('.variant').forEach(x=>x.hidden=!all && x.id!==current);
    }else if(button.hasAttribute('data-order')){
      stop();
      const byWord=button.dataset.order==='word';
      const key=({dataset:d})=>(byWord?d.word+d.speaker:d.speaker+d.word)+d.take;
      const rows=Array.from(box.querySelectorAll('.voice-row')).sort((a,b)=>key(a).localeCompare(key(b)));
      const end=box.querySelector('small');
      rows.forEach((row,i)=>{
        row.querySelector('.play').setAttribute('aria-label','Слушать вариант '+(i+1));
        box.insertBefore(row,end);
      });
      box.querySelectorAll('[data-order]').forEach(x=>x.setAttribute('aria-pressed',String(x===button)));
      box.querySelector('.audio-status').textContent=byWord?'Сначала оба голоса для каждого слова.':'Сначала слова каждого голоса.';
    }else if(button.hasAttribute('data-voice')){
      stop();
      box.querySelector('.audio-status').textContent='';
      box.querySelectorAll('[data-voice]').forEach(x=>x.setAttribute('aria-pressed',String(x===button)));
      box.querySelectorAll('[data-accent]').forEach(x=>x.hidden=x.dataset.accent!==button.dataset.voice);
    }else if(button.hasAttribute('data-variant')){
      stop();
      const all=box.querySelector('.compare-all');
      if(all){
        box.classList.remove('show-all');
        all.setAttribute('aria-pressed','false');
        all.textContent='Сравнить все';
      }
      box.querySelectorAll('[data-variant]').forEach(x=>x.setAttribute('aria-pressed',String(x===button)));
      box.querySelectorAll('.variant').forEach(x=>x.hidden=x.id!==button.getAttribute('aria-controls'));
    }else if(button.matches('[data-gate-end]'))playGate(button);
    else if(button.matches('.play'))play(button);
    else if(button.matches('.listen-all')) {
      if(sequence===button)stop();
      else play(box.querySelector('.play:not([hidden])'),button);
    }else if(button.matches('.reveal')){
      const hidden=box.classList.toggle('blind');
      const map=box.querySelector('.vowel-map');
      if(map)map.hidden=hidden;
      button.setAttribute('aria-pressed',String(hidden));
      button.textContent=(hidden?'Показать текст':'Скрыть текст')+(box.querySelector('.pitch')?' и график':'');
      box.querySelectorAll('.transcript').forEach(el=>el.hidden=hidden);
    }
  });
  window.addEventListener('pagehide',stop);
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape')return;
    const menu=active?.querySelector('.contents[open]');
    if(menu){menu.open=false;menu.querySelector('summary').focus({preventScroll:true});}
  });
  document.addEventListener('click',e=>{
    const menu=active?.querySelector('.contents[open]');
    if(menu&&!menu.contains(e.target))menu.open=false;
  });
  function open(target,focus){
    stop();
    observer?.disconnect();
    const edition=target?.closest('.edition');
    if(active!==edition&&active)active.hidden=true;
    active=edition;
    host.hidden=!active;
    sheets.hidden=Boolean(active);
    if(!active){document.title=title;return false;}
    active.hidden=false;
    const ref=target.closest('details.aside');
    if(ref)ref.open=true;
    const block=target.closest('.reading-block')||active.querySelector('.reading-block');
    for(const item of active.querySelectorAll('.reading-block'))item.hidden=item!==block;
    if(active===guide)chooseLetter(target);
    const menu=active.querySelector('.contents');
    if(menu)menu.open=menu.contains(target);
    const back=active.querySelector('.outline-return');
    if(active.id==='read-writing-system-entry'){
      const ref=block.querySelector('[data-reference]');
      for(const row of menu.querySelector('.chapter-list').children){
        row.hidden=row.matches('.reference-topics')?!ref:!!ref;
      }
      back.href=ref?'#alphabet':'#row-script';
      back.textContent=ref?'← К алфавиту':'← К программе';
    }
    block.querySelectorAll('.signal').forEach(box=>{
      if(!box.closest('[hidden]'))showTrace(box);
    });
    sections=Array.from(block.querySelectorAll('.passage,.explanation-part[id],.passage h4[id]'));
    const heading=active===guide||active.classList.contains('long-lecture')?active.querySelector('h2'):block.querySelector('h3');
    document.title=heading.textContent+' · English';
    const section=target.closest('.recap[id],.letter-entry h4[id],.passage h4[id],.worked,.first-example,.explanation-part[id],.passage');
    if(section) section.scrollIntoView({block:'start'});
    else window.scrollTo(0,0);
    if(focus){
      const destination=!section?heading:section.matches('.passage')?section.querySelector('h3'):
        section.matches('.explanation-part')?section.querySelector(':scope > h4')||section:section;
      if(destination.matches('.recap'))destination.tabIndex=-1;
      (menu?.open?menu.querySelector('summary'):destination).focus({preventScroll:true});
    }
    if(typeof IntersectionObserver!=='undefined'){
      observer=new IntersectionObserver(mark,{rootMargin:'-20% 0px -65% 0px'});
      block.querySelectorAll('.passage').forEach(s=>observer.observe(s));
    }
    mark();
    return true;
  }
  let frame=0;
  addEventListener('scroll',()=>{if(active&&!frame)frame=requestAnimationFrame(()=>{frame=0;mark()})},{passive:true});
  return {open,stop,part:()=>active?.dataset.part,resolve:hash=>Object.hasOwn(aliases,hash)?document.getElementById(aliases[hash]):null,shown:()=>Boolean(active), search:on=>{
    stop();host.hidden=on||!active;
    sheets.hidden=on||Boolean(active);
  }};
})();
