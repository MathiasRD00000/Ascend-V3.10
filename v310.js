/* ASCEND 3.10 — visual learning, useful community challenges and richer product discovery. */
'use strict';

(function(){
  const VERSION = '3.10';
  const ASSET = (name) => `assets/${name}`;
  const MEDIA = {
    skin: [
      {src:ASSET('skincare-essentials.webp'), alt:'A calm arrangement of everyday skincare essentials', label:'Start with the basics'},
      {src:ASSET('moisturizer-routine.webp'), alt:'Applying moisturizer as part of a simple routine', label:'Build a comfortable routine'},
      {src:ASSET('skincare-essentials.webp'), alt:'Skincare products arranged in soft daylight', label:'Choose products thoughtfully'}
    ],
    hair: [
      {src:ASSET('haircare-details.webp'), alt:'Haircare tools and everyday essentials', label:'Understand your hair routine'},
      {src:ASSET('grooming-tools.webp'), alt:'Personal grooming tools arranged neatly', label:'Keep tools clean'},
      {src:ASSET('creative-workspace.webp'), alt:'A calm space for planning a personal routine', label:'Make it easy to repeat'}
    ],
    groom: [
      {src:ASSET('grooming-tools.webp'), alt:'Everyday grooming tools arranged neatly', label:'Prepare your essentials'},
      {src:ASSET('haircare-details.webp'), alt:'Haircare and grooming details', label:'Keep tools in good condition'},
      {src:ASSET('moisturizer-routine.webp'), alt:'A gentle personal-care routine', label:'Choose comfortable basics'}
    ],
    style: [
      {src:ASSET('wardrobe-inspiration.webp'), alt:'A relaxed collection of wardrobe essentials', label:'Explore combinations'},
      {src:ASSET('creative-workspace.webp'), alt:'A creative planning workspace', label:'Save ideas you like'},
      {src:ASSET('reading-planning.webp'), alt:'Notes and planning on a desk', label:'Plan without pressure'}
    ],
    well: [
      {src:ASSET('nature-walk.webp'), alt:'A quiet path through a green outdoor space', label:'Make room to reset'},
      {src:ASSET('everyday-meal.webp'), alt:'A balanced everyday meal', label:'Support everyday wellbeing'},
      {src:ASSET('reading-planning.webp'), alt:'A calm space for reading and reflection', label:'Build a gentle rhythm'}
    ],
    growth: [
      {src:ASSET('reading-planning.webp'), alt:'A desk prepared for reading and planning', label:'Start with one idea'},
      {src:ASSET('creative-workspace.webp'), alt:'A bright creative workspace', label:'Practice at your pace'},
      {src:ASSET('nature-walk.webp'), alt:'A peaceful outdoor path', label:'Make space to reflect'}
    ]
  };
  const CHALLENGES = [
    {id:'reset-5',title:'The 5-minute reset',category:'Everyday life',duration:5,desc:'Make one small space easier to use, five minutes at a time.',days:['Clear one small surface','Put away five things','Prepare one useful item for tomorrow','Tidy a drawer or shelf','Organize your everyday essentials'],image:'creative-workspace.webp',tag:'LOW PRESSURE'},
    {id:'curiosity-7',title:'A week of curiosity',category:'Learning',duration:7,desc:'Follow one small question each day and discover something new.',days:['Look up a topic you have wondered about','Read or watch one reliable explanation','Write down one surprising thing','Ask someone a thoughtful question','Explore a related topic','Explain what you learned in your own words','Choose what you want to explore next'],image:'reading-planning.webp',tag:'LEARN SOMETHING'},
    {id:'outside-5',title:'A little more outside',category:'Wellbeing',duration:5,desc:'Find a comfortable moment outdoors when it fits your day.',days:['Step outside for a few minutes','Notice something in nature','Take a relaxed walk if you feel like it','Enjoy some daylight when practical','Choose an outdoor moment to repeat'],image:'nature-walk.webp',tag:'FLEXIBLE'},
    {id:'care-basics-7',title:'Keep care simple',category:'Personal care',duration:7,desc:'Review what you already use and keep your routine comfortable.',days:['Check the products you already own','Read one product label carefully','Keep a routine familiar and simple','Notice whether anything feels irritating','Avoid adding several new products at once','Review what feels comfortable','Keep only the steps that suit you'],image:'skincare-essentials.webp',tag:'NO SHOPPING REQUIRED'},
    {id:'style-play-5',title:'Style without shopping',category:'Creativity',duration:5,desc:'Try new combinations with clothes you already have.',days:['Choose a piece you enjoy wearing','Try a different combination','Save an outfit idea','Plan around the weather or activity','Keep a combination you want to wear again'],image:'wardrobe-inspiration.webp',tag:'USE WHAT YOU OWN'},
    {id:'screen-pause-5',title:'Small screen pauses',category:'Everyday wellbeing',duration:5,desc:'Add a few comfortable breaks from screens during your usual day.',days:['Take one screen break','Look into the distance for a moment','Adjust your screen position or lighting','Stretch or move comfortably','Notice which break felt useful'],image:'creative-workspace.webp',tag:'GENTLE REMINDERS'}
  ];

  function ensureCommunityState(){
    state.community = state.community && typeof state.community === 'object' ? state.community : {};
    state.community.joined = state.community.joined && typeof state.community.joined === 'object' ? state.community.joined : {};
    state.community.customChallenges = Array.isArray(state.community.customChallenges) ? state.community.customChallenges : [];
    state.community.notes = Array.isArray(state.community.notes) ? state.community.notes : [];
  }
  ensureCommunityState();
  state.version = VERSION;
  const previousSave = save;
  save = function(){
    const result = previousSave();
    state.version = VERSION;
    if(result){ try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch(error) { console.warn('ASCEND could not save the current version marker.', error); } }
    return result;
  };

  function guideTone(guide){
    const cat = String(guide?.category || '').toLowerCase();
    if(cat.includes('skin') || cat.includes('care')) return 'skin';
    if(cat.includes('hair')) return 'hair';
    if(cat.includes('groom')) return 'groom';
    if(cat.includes('style') || cat.includes('wardrobe')) return 'style';
    if(cat.includes('well') || cat.includes('health')) return 'well';
    return 'growth';
  }
  function mediaFor(guide){ return MEDIA[guideTone(guide)] || MEDIA.growth; }
  function safeText(value,max=180){ return String(value||'').replace(/[<>]/g,'').trim().slice(0,max); }
  function challengeById(id){ return [...CHALLENGES,...state.community.customChallenges].find(c=>c.id===id); }
  function challengeData(id){ return state.community.joined[id] || null; }
  function checkinCount(id){ return challengeData(id)?.checkIns?.length || 0; }
  function isCheckedToday(id){ return (challengeData(id)?.checkIns||[]).includes(todayKey()); }
  function challengeCard(challenge){
    const joined = !!challengeData(challenge.id), count=checkinCount(challenge.id), checked=isCheckedToday(challenge.id);
    const pct = Math.min(100, Math.round(count / Math.max(1,challenge.duration) * 100));
    return `<article class="v310-challenge-card">
      <div class="v310-challenge-image"><img src="${ASSET(challenge.image||'creative-workspace.webp')}" alt="" loading="lazy"><span>${esc(challenge.tag||challenge.category)}</span></div>
      <div class="v310-challenge-body"><div class="v310-challenge-meta"><span>${esc(challenge.category)}</span><span>${challenge.duration} DAYS</span></div><h3>${esc(challenge.title)}</h3><p>${esc(challenge.desc)}</p>
      ${joined?`<div class="v310-challenge-progress"><div><b>${count} / ${challenge.duration} check-ins</b><span>${pct}%</span></div><span class="v310-progress-track"><i style="width:${pct}%"></i></span></div><div class="v310-challenge-actions"><button class="btn ${checked?'secondary':'primary'} small" type="button" data-v310-checkin="${esc(challenge.id)}" ${checked?'disabled':''}>${checked?'✓ Done today':'Check in today'}</button><button class="btn secondary small" type="button" data-v310-share-challenge="${esc(challenge.id)}">Share ↗</button><button class="v310-text-button" type="button" data-v310-leave="${esc(challenge.id)}">Leave</button></div>`:
      `<div class="v310-challenge-actions"><button class="btn primary small" type="button" data-v310-join="${esc(challenge.id)}">Join challenge ↗</button><button class="btn secondary small" type="button" data-v310-share-challenge="${esc(challenge.id)}">Share ↗</button></div>`}
      </div></article>`;
  }
  function communityPage(){
    ensureCommunityState();
    const joined = [...CHALLENGES,...state.community.customChallenges].filter(c=>challengeData(c.id));
    const notes = state.community.notes.slice(0,8);
    return `<div class="page-view v310-community-page">
      <section class="v310-community-hero"><div class="v310-community-hero-copy"><span class="eyebrow">THE ASCEND COMMUNITY SPACE</span><h1>Grow at your own <em>pace.</em></h1><p>Join small, flexible challenges, share ideas with people you know and collect the little wins that make a week feel good.</p><div class="v310-hero-actions"><a class="btn primary" href="#v310-challenges">Explore challenges ↓</a><a class="btn secondary" href="#v310-notes">Share a small win</a></div><small>Challenges and notes are saved on this device. Share them with friends using your own share options.</small></div><div class="v310-community-hero-photo"><img src="${ASSET('nature-walk.webp')}" alt="A peaceful outdoor path" loading="eager"><div><b>Small steps add up.</b><span>YOUR SPACE · YOUR PACE</span></div></div></section>
      <section class="v310-community-stats"><div><b>${joined.length}</b><span>Challenges joined</span></div><div><b>${joined.reduce((n,c)=>n+checkinCount(c.id),0)}</b><span>Check-ins recorded</span></div><div><b>${notes.length}</b><span>Saved reflections</span></div></section>
      <section id="v310-challenges" class="v310-section"><div class="v310-section-head"><div><span class="eyebrow">MAKE IT A LITTLE MORE FUN</span><h2>Community challenges</h2><p>Try one, invite a friend or create a challenge that fits your week.</p></div><span class="v310-section-index">01 / CHALLENGES</span></div><div class="v310-challenge-grid">${[...CHALLENGES,...state.community.customChallenges].map(challengeCard).join('')}</div></section>
      <section class="v310-create-challenge"><div><span class="eyebrow">YOUR IDEA, YOUR RULES</span><h2>Create a small challenge.</h2><p>Keep it positive, flexible and easy to complete. You can share it with friends afterwards.</p></div><form id="v310ChallengeForm" class="v310-create-form"><label>Challenge name<input name="title" maxlength="48" required placeholder="e.g. 5 days of learning"></label><label>What is it about?<input name="desc" maxlength="130" required placeholder="One small action each day"></label><div class="v310-form-row"><label>Length<select name="duration"><option value="3">3 days</option><option value="5" selected>5 days</option><option value="7">7 days</option></select></label><label>Category<select name="category"><option>Everyday life</option><option>Learning</option><option>Creativity</option><option>Wellbeing</option><option>Personal care</option></select></label></div><button class="btn primary" type="submit">Create challenge ↗</button></form></section>
      <section class="v310-section v310-sharing-section" id="v310-notes"><div class="v310-section-head"><div><span class="eyebrow">NOT EVERYTHING NEEDS TO BE BIG</span><h2>Share a small win.</h2><p>Write down something you learned, enjoyed or completed. Your note stays private until you choose to share it.</p></div><span class="v310-section-index">02 / REFLECTIONS</span></div><form id="v310NoteForm" class="v310-note-form"><textarea name="note" maxlength="260" rows="3" required placeholder="This week I learned… or Something that made today better was…"></textarea><div><span>Up to 260 characters · stored on this device</span><button class="btn primary" type="submit">Save my note</button></div></form><div class="v310-note-grid">${notes.length?notes.map(note=>`<article class="v310-note-card"><span class="eyebrow">YOUR NOTE · ${esc(note.date||'')}</span><p>${esc(note.text)}</p><button class="v310-text-button" type="button" data-v310-share-note="${esc(note.id)}">Share note ↗</button><button class="v310-delete-note" type="button" data-v310-delete-note="${esc(note.id)}" aria-label="Delete note">×</button></article>`).join(''):'<div class="v310-empty-note"><b>Your first small win goes here.</b><p>Save a reflection, then choose whether to share it.</p></div>'}</div></section>
      <section class="v310-community-footnote"><span>◎</span><p><b>Honest community features:</b> this version saves challenges and notes in your browser and lets you share them externally. It does not pretend to host public posts, likes or user accounts. A real shared community feed would need a secure backend and moderation.</p></section>
    </div>`;
  }

  function guideStudio(guide){
    const media=mediaFor(guide), approach=(guide.approach||[]).slice(0,3);
    const cards=media.map((item,i)=>`<article class="v310-learning-card"><img src="${item.src}" alt="${esc(item.alt)}" loading="lazy"><div><span>FIELD NOTE 0${i+1}</span><h3>${esc(item.label)}</h3><p>${esc(approach[i]||guide.summary)}</p></div></article>`).join('');
    const isProductRelevant=/skin|care|hair|groom/i.test(String(guide.category||''));
    return `<section class="v310-guide-studio"><div class="v310-studio-head"><div><span class="eyebrow">THE VISUAL FIELD GUIDE</span><h2>Learn it, see it, <em>use it.</em></h2><p>Explore the key ideas through images, practical notes and steps you can return to.</p></div><div class="v310-studio-badge">GUIDE<br><b>01</b></div></div><div class="v310-learning-grid">${cards}</div><div class="v310-guide-toolrow"><div><b>Your next step</b><span>Jump straight into the practical section when you're ready.</span></div><a class="btn primary" href="#v34-ch-steps">Start the tutorial ↓</a>${isProductRelevant?`<button type="button" class="btn secondary" data-v310-find-products="${esc(guide.id)}">Find products for this topic ↗</button>`:''}</div></section>`;
  }

  // Replace the generic remote-image collage with cohesive, locally bundled visual assets.
  v39GuideVisual = function(guide){
    const media=mediaFor(guide);
    return `<section class="v39-guide-visual v310-guide-visual" aria-label="Visual introduction to ${esc(guide.title)}"><div class="v39-guide-visual-copy"><span class="eyebrow">A VISUAL GUIDE · ${esc(guide.category).toUpperCase()}</span><h2>Explore the topic, <em>step by step.</em></h2><p>${esc(guide.summary)} Clear explanations, real-life examples and practical steps are all in one place.</p><div class="v39-visual-tags"><span>Visual learning</span><span>Practical steps</span><span>Saved progress</span></div></div><div class="v39-guide-photo-grid"><figure class="v39-guide-photo-main"><img src="${media[0].src}" alt="${esc(media[0].alt)}" loading="lazy"><figcaption>${esc(media[0].label)}</figcaption></figure><figure><img src="${media[1].src}" alt="${esc(media[1].alt)}" loading="lazy"><figcaption>${esc(media[1].label)}</figcaption></figure><figure><img src="${media[2].src}" alt="${esc(media[2].alt)}" loading="lazy"><figcaption>${esc(media[2].label)}</figcaption></figure></div></section>`;
  };

  function addLibraryPhotography(){
    $$('.v34-guide-card').forEach(card=>{
      if(card.querySelector('.v310-card-photo'))return;
      const tone=card.dataset.tone||'growth';
      const lookup={skin:'skincare-essentials.webp',hair:'haircare-details.webp',groom:'grooming-tools.webp',style:'wardrobe-inspiration.webp',well:'nature-walk.webp',growth:'reading-planning.webp'};
      const image=document.createElement('img');image.className='v310-card-photo';image.src=ASSET(lookup[tone]||lookup.growth);image.alt='';image.loading='lazy';
      const art=card.querySelector('.v34-guide-card-art');if(art)art.prepend(image);
    });
  }
  function addStepPhotography(guide){
    const media=mediaFor(guide);
    $$('.v34-step-card').forEach((card,index)=>{
      if(card.querySelector('.v310-step-image'))return;
      const item=media[index%media.length];
      const img=document.createElement('img');img.className='v310-step-image';img.src=item.src;img.alt=item.alt;img.loading='lazy';
      const check=card.querySelector('.v34-step-check');
      if(check)check.insertAdjacentElement('afterend',img);else card.prepend(img);
      card.classList.add('v310-has-photo');
    });
  }
  function enhanceGuidePage(){
    const root=$('#appMain .v39-guide-page');if(!root)return;
    const guide=window.ASCEND_GUIDES.find(g=>g.id===state.activeGuideId);if(!guide)return;
    const visual=root.querySelector('.v310-guide-visual');
    if(visual&&!root.querySelector('.v310-guide-studio'))visual.insertAdjacentHTML('afterend',guideStudio(guide));
    addStepPhotography(guide);
    const progress=root.querySelector('.v34-guide-progress-card');
    if(progress&&!root.querySelector('.v310-guide-mini-nav'))progress.insertAdjacentHTML('beforebegin',`<div class="v310-guide-mini-nav"><a href="#v34-ch-overview">Overview</a><a href="#v34-ch-understanding">Understand</a><a href="#v34-ch-steps">Practical steps</a><a href="#v34-ch-routine">Routine</a><a href="#v34-ch-related">Next guides</a></div>`);
  }

  // A compact callout makes the community space discoverable from the first screen.
  const baseHome=RENDERERS.home;
  RENDERERS.home=function(){
    let html=baseHome();
    const card=`<section class="v310-home-community"><div class="v310-home-community-photo"><img src="${ASSET('creative-workspace.webp')}" alt="A creative workspace" loading="lazy"></div><div class="v310-home-community-copy"><span class="eyebrow">A LITTLE MOTIVATION</span><h2>Make progress feel <em>more social.</em></h2><p>Try a community challenge, invite a friend or save a small win from your week.</p><button class="btn primary" type="button" data-page="community">Explore the community ↗</button></div></section>`;
    return html.replace(/<\/div>\s*$/,card+'</div>');
  };

  ALL_PAGES.push('community');
  RENDERERS.community=communityPage;
  const baseRenderNav=renderNav;
  renderNav=function(){
    baseRenderNav();
    const side=$('#sideNav');
    if(side&&!side.querySelector('[data-v310-community-nav]')){
      const section=document.createElement('section');section.className='nav-group v310-community-nav';section.innerHTML=`<div class="nav-label">COMMUNITY</div>${navButton('community','Community','✦')}`;
      const settings=side.querySelector('.settings-nav');side.insertBefore(section,settings||null);
      const item=section.querySelector('[data-page="community"]');if(item)item.dataset.v310CommunityNav='true';
    }
    const mobile=$('#mobileNav');
    if(mobile){
      mobile.innerHTML=[['home','Home','⌂'],['guides','Guides','☷'],['community','Community','✦'],['assistant','Ask','✧'],['facecare','Care','◉']].map(([id,label,icon])=>navButton(id,label,icon,true)).join('')+`<button class="nav-item v34-more-nav" type="button" data-v34-more><span class="nav-icon">＋</span><span>More</span></button>`;
    }
    const labels={community:'COMMUNITY SPACE'};const current=$('#currentSection');if(current&&labels[activePage])current.textContent=labels[activePage];
    const brand=$('.brand-name small');if(brand)brand.textContent='PERSONAL SPACE · 3.10';
    const footer=$('.app-footer span:first-child b');if(footer)footer.textContent='3.10';
    const title=document.querySelector('title');if(title)title.textContent='ASCEND 3.10 — Your personal space';
  };

  const baseRenderPage=renderPage;
  renderPage=function(){
    baseRenderPage();
    if(activePage==='guides')addLibraryPhotography();
    if(activePage==='guideDetail')enhanceGuidePage();
  };

  function shareText(title,text){
    const payload=`${title}\n\n${text}\n\nShared from ASCEND.`;
    if(navigator.share){navigator.share({title,text:payload}).catch(()=>{});return;}
    if(navigator.clipboard?.writeText){navigator.clipboard.writeText(payload).then(()=>toast('Copied. Share it wherever you like.'),()=>window.prompt('Copy this text to share:',payload));return;}
    window.prompt('Copy this text to share:',payload);
  }
  function joinChallenge(id){
    const item=challengeById(id);if(!item)return;
    state.community.joined[id]={joinedAt:todayKey(),checkIns:[]};save();renderPage();toast(`Joined ${item.title}. Take it at your own pace.`);
  }
  function leaveChallenge(id){
    delete state.community.joined[id];save();renderPage();toast('Challenge removed from your space.');
  }
  function checkIn(id){
    const item=challengeById(id),entry=challengeData(id);if(!item||!entry)return;
    entry.checkIns=Array.isArray(entry.checkIns)?entry.checkIns:[];
    if(entry.checkIns.includes(todayKey()))return;
    entry.checkIns.push(todayKey());save();renderPage();toast('Check-in saved. Nice little win.');
  }
  function shareChallenge(id){
    const item=challengeById(id);if(!item)return;
    const body=`${item.desc}\n\n${item.duration}-day idea:\n${(item.days||[]).map((day,i)=>`${i+1}. ${day}`).join('\n')}\n\nNo pressure to do it perfectly. Join me if it sounds fun.`;
    shareText(item.title,body);
  }
  function createChallenge(form){
    const data=new FormData(form),title=safeText(data.get('title'),48),desc=safeText(data.get('desc'),130),duration=Math.max(3,Math.min(7,Number(data.get('duration'))||5)),category=safeText(data.get('category'),32);
    if(!title||!desc){toast('Add a name and a short description first.');return;}
    const id=`custom-${Date.now().toString(36)}`;
    state.community.customChallenges.unshift({id,title,desc,duration,category,tag:'YOUR CHALLENGE',image:'creative-workspace.webp',days:Array.from({length:duration},(_,i)=>`Choose one small action related to ${title.toLowerCase()}.`)});
    state.community.customChallenges=state.community.customChallenges.slice(0,8);state.community.joined[id]={joinedAt:todayKey(),checkIns:[]};save();renderPage();toast('Your challenge is ready. Share it with a friend.');
  }
  function addNote(form){
    const data=new FormData(form),text=safeText(data.get('note'),260);if(!text){toast('Write a small win or idea first.');return;}
    state.community.notes.unshift({id:`note-${Date.now().toString(36)}`,text,date:todayKey()});state.community.notes=state.community.notes.slice(0,20);save();renderPage();toast('Your note is saved on this device.');
  }
  function shareNote(id){const note=state.community.notes.find(n=>n.id===id);if(note)shareText('A small win from my week',note.text);}

  document.addEventListener('click',event=>{
    const target=event.target.closest('[data-v310-join]');if(target){joinChallenge(target.dataset.v310Join);return;}
    const check=event.target.closest('[data-v310-checkin]');if(check){checkIn(check.dataset.v310Checkin);return;}
    const leave=event.target.closest('[data-v310-leave]');if(leave){leaveChallenge(leave.dataset.v310Leave);return;}
    const share=event.target.closest('[data-v310-share-challenge]');if(share){shareChallenge(share.dataset.v310ShareChallenge);return;}
    const shareNoteButton=event.target.closest('[data-v310-share-note]');if(shareNoteButton){shareNote(shareNoteButton.dataset.v310ShareNote);return;}
    const deleteNote=event.target.closest('[data-v310-delete-note]');if(deleteNote){state.community.notes=state.community.notes.filter(n=>n.id!==deleteNote.dataset.v310DeleteNote);save();renderPage();toast('Note deleted.');return;}
    const product=event.target.closest('[data-v310-find-products]');if(product){
      const guide=window.ASCEND_GUIDES.find(g=>g.id===product.dataset.v310FindProducts);navigate('assistant');
      const input=$('#v37ChatInput');const form=$('#v37ChatForm');if(input&&form){input.value=`Find and compare a wider range of current products available in Norway for ${guide?.title||'this topic'}. Look for different brands and budgets, avoid repeating products already discussed, and cite direct retailer or manufacturer pages.`;form.requestSubmit();}
      return;
    }
  });
  document.addEventListener('submit',event=>{
    if(event.target.id==='v310ChallengeForm'){event.preventDefault();createChallenge(event.target);}
    if(event.target.id==='v310NoteForm'){event.preventDefault();addNote(event.target);}
  });

  // Finalize initial route after registering the new renderer and navigation.
  state.version=VERSION;
  renderNav();
  renderPage();
  save();
})();
