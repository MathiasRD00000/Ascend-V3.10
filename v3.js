/* ASCEND 3.3 — personalization, persistent guides and one-time onboarding. */
'use strict';

const V3_CATEGORIES = [
  {id:'acne',label:'Breakouts & acne',group:'Skin & care',icon:'✧',description:'Gentle, practical guidance for breakout-prone skin.'},
  {id:'blackheads',label:'Blackheads',group:'Skin & care',icon:'◌',description:'Understand clogged pores without harsh removal tricks.'},
  {id:'skin-texture',label:'Skin texture & pores',group:'Skin & care',icon:'◇',description:'Learn what normal skin texture is and how to care for it.'},
  {id:'dry-skin',label:'Dry or tight skin',group:'Skin & care',icon:'☼',description:'Simple ideas for supporting skin comfort.'},
  {id:'sensitive-skin',label:'Sensitive skin',group:'Skin & care',icon:'♡',description:'Keep care gentle and notice possible irritants.'},
  {id:'skincare-basics',label:'Skincare basics',group:'Skin & care',icon:'✦',description:'A simple routine built around the essentials.'},
  {id:'haircare',label:'Haircare',group:'Personal care',icon:'⌁',description:'Practical care for hair and scalp comfort.'},
  {id:'grooming',label:'Grooming',group:'Personal care',icon:'✂',description:'Keep useful preferences and habits together.'},
  {id:'sleep',label:'Sleep & wind-down',group:'Wellbeing',icon:'☾',description:'Build a flexible transition into rest.'},
  {id:'movement',label:'Movement & activity',group:'Wellbeing',icon:'↗',description:'Find safe, enjoyable movement that fits your day.'},
  {id:'style',label:'Personal style',group:'Style & planning',icon:'◈',description:'Explore outfits around comfort and your own taste.'},
  {id:'confidence',label:'Confidence',group:'Personal growth',icon:'◎',description:'Practice self-respect, boundaries and useful skills.'},
  {id:'personal-growth',label:'Personal development',group:'Personal growth',icon:'✦',description:'Turn an interest into manageable next steps.'}
];
const V3_DEFAULTS = {
  personalization:{selectedCategories:[],mainFocus:'',onboardingComplete:false,onboardingCompletedAt:null,dashboardSections:{focus:true,recommendations:true,recent:true,otherInterests:true}},
  guideProgress:{},savedGuides:[],recentGuides:[],activeGuideId:'',
  photoAnalysis:{status:'planned',enabled:false,consentRequired:true,storagePolicy:'not-configured'}
};

function ensureV3State(){
  state.personalization={...V3_DEFAULTS.personalization,...(state.personalization||{})};
  state.personalization.dashboardSections={...V3_DEFAULTS.personalization.dashboardSections,...(state.personalization.dashboardSections||{})};
  state.personalization.selectedCategories=[...new Set((Array.isArray(state.personalization.selectedCategories)?state.personalization.selectedCategories:[]).filter(id=>V3_CATEGORIES.some(c=>c.id===id)))];
  if(!state.personalization.selectedCategories.includes(state.personalization.mainFocus)) state.personalization.mainFocus=state.personalization.selectedCategories[0]||'';
  state.guideProgress=state.guideProgress&&typeof state.guideProgress==='object'?state.guideProgress:{};
  state.savedGuides=Array.isArray(state.savedGuides)?[...new Set(state.savedGuides.filter(id=>window.ASCEND_GUIDES.some(g=>g.id===id)))]:[];
  state.recentGuides=Array.isArray(state.recentGuides)?[...new Set(state.recentGuides.filter(id=>window.ASCEND_GUIDES.some(g=>g.id===id)))].slice(0,8):[];
  state.activeGuideId=window.ASCEND_GUIDES.some(g=>g.id===state.activeGuideId)?state.activeGuideId:'';
  state.photoAnalysis={...V3_DEFAULTS.photoAnalysis,...(state.photoAnalysis||{})};
  state.version='3.3';
}
ensureV3State();
let v3StorageWarningShown=false;
save=function(){
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));return true;}
  catch(error){if(!v3StorageWarningShown){v3StorageWarningShown=true;toast('Browser storage is unavailable. Changes will last only for this session.');}return false;}
};

// Extend existing navigation rather than rebuilding the application shell.
if(!NAV_GROUPS.some(group=>group.items.some(item=>item[0]==='personalize'))){
  NAV_GROUPS.push({label:'YOUR ASCEND',items:[['personalize','My focus','✦'],['guides','Guide library','☷']]});
}
for(const page of ['personalize','guides','guideDetail']) if(!ALL_PAGES.includes(page)) ALL_PAGES.push(page);

const originalRenderNav=renderNav;
renderNav=function(){
  originalRenderNav();
  const labels={...{personalize:'MY FOCUS',guides:'GUIDE LIBRARY',guideDetail:'YOUR GUIDE'}};
  if(labels[activePage]) $('#currentSection').textContent=labels[activePage];
  const brand=$('.brand-name small'); if(brand) brand.textContent='PERSONAL SPACE · 3.3';
  // Keep every section reachable on mobile; the bottom bar becomes horizontally scrollable.
  const mobileItems=NAV_GROUPS.flatMap(group=>group.items).concat([['settings','Settings','⚙']]);
  $('#mobileNav').innerHTML=mobileItems.map(([id,label,icon])=>navButton(id,label,icon,true)).join('');
};

function v3Progress(guide){
  const saved=state.guideProgress[guide.id]||{completedSteps:[]};
  const done=Array.isArray(saved.completedSteps)?saved.completedSteps.length:0;
  return {done,total:guide.steps.length,pct:guide.steps.length?Math.round(done/guide.steps.length*100):0};
}
function v3GuideCard(guide,featured=false){
  const p=v3Progress(guide); const isSaved=state.savedGuides.includes(guide.id);
  return `<article class="v3-guide-card ${featured?'featured':''}">
    <div class="v3-guide-card-top"><span class="v3-guide-icon">${guide.icon}</span><span class="v3-guide-type">${esc(guide.category)} · ${esc(guide.level)}</span></div>
    <h3>${esc(guide.title)}</h3><p>${esc(guide.summary)}</p>
    <div class="v3-guide-progress"><span style="width:${p.pct}%"></span></div>
    <div class="v3-guide-card-foot"><small>${p.done}/${p.total} steps · ${p.pct}%</small><div><button class="v3-icon-button" data-v3-action="toggle-save" data-guide-id="${guide.id}" aria-label="${isSaved?'Remove saved guide':'Save guide'}" title="${isSaved?'Saved':'Save guide'}">${isSaved?'★':'☆'}</button><button class="btn secondary small" data-v3-open-guide="${guide.id}">${p.pct===100?'Review guide':'Open guide'} ↗</button></div></div>
  </article>`;
}
function v3RecommendedGuides(){
  const focus=state.personalization.mainFocus;
  const selected=state.personalization.selectedCategories;
  const order=[focus,...selected.filter(id=>id!==focus)];
  const list=[];
  for(const id of order){const g=window.ASCEND_GUIDES.find(x=>x.id===id);if(g&&!list.some(x=>x.id===g.id))list.push(g);}
  for(const id of order){const g=window.ASCEND_GUIDES.find(x=>x.related?.includes(id)&&!list.some(y=>y.id===x.id));if(g)list.push(g);}
  for(const g of window.ASCEND_GUIDES){if(!list.some(x=>x.id===g.id))list.push(g);}
  return list.sort((a,b)=>{
    const aFocus=a.id===focus?0:1,bFocus=b.id===focus?0:1;
    const aDone=v3Progress(a).pct===100?1:0,bDone=v3Progress(b).pct===100?1:0;
    return aFocus-bFocus||aDone-bDone;
  }).slice(0,3);
}
function v3FocusBlock(showOther=state.personalization.dashboardSections.otherInterests){
  const p=state.personalization; const focus=V3_CATEGORIES.find(c=>c.id===p.mainFocus); const selected=p.selectedCategories.map(id=>V3_CATEGORIES.find(c=>c.id===id)).filter(Boolean);
  if(!focus) return `<section class="v3-focus-banner"><div><div class="eyebrow">YOUR ASCEND · PERSONAL SETUP</div><h2>Make this space yours.</h2><p>Choose a few areas you care about, then select one Main Focus. You can change everything later.</p></div><button class="btn primary" data-page="personalize">Personalize ASCEND ↗</button></section>`;
  return `<section class="v3-focus-banner"><div class="v3-focus-copy"><div class="eyebrow">YOUR MAIN FOCUS</div><h2>${focus.icon} ${esc(focus.label)}</h2><p>${esc(focus.description)} Your other interests stay available too.</p><div class="v3-chip-row">${showOther?selected.filter(c=>c.id!==focus.id).slice(0,5).map(c=>`<span class="v3-chip">${c.icon} ${esc(c.label)}</span>`).join(''):''}${showOther&&selected.length>6?`<span class="v3-chip">+${selected.length-6} more</span>`:''}</div></div><div class="v3-focus-actions"><button class="btn secondary small" data-page="personalize">Edit focus</button><button class="btn ghost small" data-page="guides">Explore guides ↗</button></div></section>`;
}
function v3HomePersonalization(){
  const sections=state.personalization.dashboardSections;
  const recommendations=v3RecommendedGuides();
  const recent=state.recentGuides.map(id=>window.ASCEND_GUIDES.find(g=>g.id===id)).filter(Boolean).slice(0,3);
  return `<div class="v3-dashboard-block">${sections.focus?v3FocusBlock(sections.otherInterests):''}
    ${sections.recommendations?`<section class="v3-section"><div class="v3-section-heading"><div><div class="eyebrow">CHOSEN FOR YOUR FOCUS</div><h2>Your next useful guides</h2><p>Based on your selected interests and progress.</p></div><button class="text-link" data-page="guides">View all guides ↗</button></div><div class="v3-guide-grid">${recommendations.map(g=>v3GuideCard(g,true)).join('')}</div></section>`:''}
    ${sections.recent&&recent.length?`<section class="v3-section"><div class="v3-section-heading"><div><div class="eyebrow">PICK UP WHERE YOU LEFT OFF</div><h2>Recently opened</h2></div></div><div class="v3-recent-row">${recent.map(g=>`<button class="v3-recent-item" data-v3-open-guide="${g.id}"><span>${g.icon}</span><b>${esc(g.title)}</b><small>Continue guide ↗</small></button>`).join('')}</div></section>`:''}
  </div>`;
}
const basePageHome=pageHome;
RENDERERS.home=function(){return basePageHome().replace('</header>',`</header>${v3HomePersonalization()}`);};

function pagePersonalize(){
  const selected=state.personalization.selectedCategories;
  const focus=state.personalization.mainFocus;
  const groups=[...new Set(V3_CATEGORIES.map(c=>c.group))];
  return `<div class="page-view v3-page">${header('YOUR SPACE, YOUR PRIORITIES','Build your <em>own focus.</em>','Select as many areas as you like, then choose one Main Focus. Your other interests remain part of your dashboard.')}
    <section class="v3-intro-card"><div class="v3-intro-icon">✦</div><div><b>There is no perfect setup.</b><p>Choose what feels useful right now. Your choices are editable at any time, and nothing here is a score or a comparison.</p></div><span class="v3-count-pill">${selected.length} selected</span></section>
    <section class="v3-section"><div class="v3-section-heading"><div><div class="eyebrow">STEP 01 · CHOOSE YOUR INTERESTS</div><h2>What would you like to explore?</h2><p>Select multiple areas. You can add or remove them whenever your goals change.</p></div></div>
      ${groups.map(group=>`<div class="v3-category-group"><div class="v3-group-title">${esc(group)}</div><div class="v3-category-grid">${V3_CATEGORIES.filter(c=>c.group===group).map(c=>`<label class="v3-category-option ${selected.includes(c.id)?'is-selected':''}"><input type="checkbox" data-v3-interest="${c.id}" ${selected.includes(c.id)?'checked':''}><span class="v3-option-check">${selected.includes(c.id)?'✓':'+'}</span><span class="v3-option-icon">${c.icon}</span><b>${esc(c.label)}</b><small>${esc(c.description)}</small></label>`).join('')}</div></div>`).join('')}
    </section>
    <section class="v3-section v3-focus-picker"><div class="v3-section-heading"><div><div class="eyebrow">STEP 02 · SET YOUR PRIORITY</div><h2>Choose your Main Focus</h2><p>Your Main Focus receives priority in recommendations. It never hides your other selected areas.</p></div></div>
      ${selected.length?`<div class="v3-focus-list">${selected.map(id=>{const c=V3_CATEGORIES.find(x=>x.id===id);return `<label class="v3-focus-option ${focus===id?'is-active':''}"><input type="radio" name="v3-main-focus" data-v3-focus="${id}" ${focus===id?'checked':''}><span class="v3-option-icon">${c.icon}</span><span><b>${esc(c.label)}</b><small>${focus===id?'Current Main Focus':'Set as Main Focus'}</small></span><span class="v3-radio-mark"></span></label>`;}).join('')}</div>`:empty('Choose at least one interest','Your Main Focus must be one of your selected categories. Select an interest above to get started.')}
    </section>
    <section class="v3-section"><div class="v3-section-heading"><div><div class="eyebrow">STEP 03 · YOUR DASHBOARD</div><h2>Choose what appears first</h2><p>You can still reach every feature from the navigation.</p></div></div><div class="v3-dashboard-options">${[['focus','Main Focus card','Keep your current priority visible.'],['recommendations','Recommended guides','Show guides selected from your interests.'],['recent','Recently opened','Quickly return to guides you visited.'],['otherInterests','Other interests','Keep your secondary selections visible.']].map(([id,label,desc])=>`<label class="v3-setting-toggle"><span><b>${label}</b><small>${desc}</small></span><input type="checkbox" data-v3-dashboard="${id}" ${state.personalization.dashboardSections[id]?'checked':''}></label>`).join('')}</div></section>
    <div class="v3-bottom-actions"><span>Changes are saved automatically on this device.</span><button class="btn primary" data-page="home">Return to my dashboard ↗</button></div>
  </div>`;
}
function v3SavedCompletedBlock(){
  const saved=state.savedGuides.map(id=>window.ASCEND_GUIDES.find(g=>g.id===id)).filter(Boolean);
  const completed=window.ASCEND_GUIDES.filter(g=>v3Progress(g).pct===100);
  return `<section class="v3-section v3-library-collections"><div class="v3-section-heading"><div><div class="eyebrow">YOUR LIBRARY</div><h2>Saved & completed</h2><p>Keep useful guides close and revisit anything you have finished.</p></div></div><div class="v3-library-collection-grid"><div class="v3-library-collection"><b>Saved guides <span>${saved.length}</span></b>${saved.length?`<div class="v3-mini-guide-list">${saved.map(g=>`<button data-v3-open-guide="${g.id}"><span>${g.icon}</span><b>${esc(g.title)}</b><small>Open ↗</small></button>`).join('')}</div>`:`<p class="muted-copy">Save any guide with the star icon to find it here.</p>`}</div><div class="v3-library-collection"><b>Completed guides <span>${completed.length}</span></b>${completed.length?`<div class="v3-mini-guide-list">${completed.map(g=>`<button data-v3-open-guide="${g.id}"><span>✓</span><b>${esc(g.title)}</b><small>Review ↗</small></button>`).join('')}</div>`:`<p class="muted-copy">Finish every step in a guide and it will appear here.</p>`}</div></div></section>`;
}
function pageGuides(){
  const focus=state.personalization.mainFocus;
  return `<div class="page-view v3-page">${header('A GUIDE FOR EVERY STEP','Explore the <em>guide library.</em>','Practical, calm information with actions you can save and revisit.')}
    ${focus?v3FocusBlock():''}
    <section class="v3-guide-library-tools"><div class="v3-search-wrap"><span>⌕</span><input id="v3GuideSearch" type="search" placeholder="Search guides or topics…" aria-label="Search guides"></div><span class="v3-count-pill">${window.ASCEND_GUIDES.length} guides</span></section>
    ${v3SavedCompletedBlock()}
    <div class="v3-guide-grid v3-library-grid" id="v3GuideGrid">${window.ASCEND_GUIDES.map(g=>v3GuideCard(g)).join('')}</div>
    <p class="v3-library-note">Guides are general information, not individual medical advice. You can save a guide or track the steps you choose to try.</p>
  </div>`;
}
function guideDetailPage(){
  const g=window.ASCEND_GUIDES.find(x=>x.id===state.activeGuideId)||window.ASCEND_GUIDES[0];
  if(!g)return `<div class="page-view">${empty('Guide unavailable','This guide could not be found.','<button class="btn primary" data-page="guides">Back to guide library</button>')}</div>`;
  const progressData=v3Progress(g);const progressRecord=state.guideProgress[g.id]||{completedSteps:[]};const saved=state.savedGuides.includes(g.id);
  const list=(title,items,icon='•')=>`<section class="v3-guide-section"><div class="eyebrow">${icon} ${title.toUpperCase()}</div><div class="v3-reading-list">${items.map(item=>`<p>${esc(item)}</p>`).join('')}</div></section>`;
  return `<div class="page-view v3-page v3-detail-page">
    <button class="v3-back-link" data-page="guides">← Back to guide library</button>
    <header class="v3-guide-hero"><div class="v3-guide-hero-mark">${g.icon}</div><div class="eyebrow">${esc(g.category)} · ${esc(g.level)}</div><h1>${esc(g.title)}</h1><p>${esc(g.summary)}</p><div class="v3-guide-hero-actions"><button class="btn primary" data-v3-action="toggle-save" data-guide-id="${g.id}">${saved?'★ Saved guide':'☆ Save guide'}</button><span class="v3-count-pill">${progressData.done}/${progressData.total} steps complete</span>${progressData.done?`<button class="btn ghost small" data-v3-action="clear-guide-progress" data-guide-id="${g.id}">Reset progress</button>`:''}</div></header>
    <section class="v3-guide-progress-panel"><div class="v3-progress-copy"><b>Your guide progress</b><span>${progressData.pct}%</span></div><div class="v3-guide-progress large"><span style="width:${progressData.pct}%"></span></div><small>Your progress is saved automatically in this browser.</small></section>
    ${list('Overview',[g.overview],'01')}
    ${list('Understanding',g.understanding,'02')}
    ${list('Recommended approach',g.approach,'03')}
    <section class="v3-guide-section"><div class="eyebrow">04 · FOLLOW ALONG</div><div class="v3-section-heading"><div><h2>Step-by-step guide</h2><p>Check off the steps that are useful to you. You can return and change them later.</p></div></div><div class="v3-step-list">${g.steps.map((s,i)=>`<label class="v3-step ${progressRecord.completedSteps.includes(i)?'is-done':''}"><input type="checkbox" data-v3-step="${g.id}" data-step-index="${i}" ${progressRecord.completedSteps.includes(i)?'checked':''}><span class="v3-step-number">${String(i+1).padStart(2,'0')}</span><span><b>${esc(s[0])}</b><small>${esc(s[1])}</small></span><span class="v3-step-check">✓</span></label>`).join('')}</div></section>
    ${list('Morning routine',g.morning,'05')}
    ${list('Evening routine',g.evening,'06')}
    ${list('Mistakes to avoid',g.mistakes,'07')}
    <section class="v3-guide-section v3-note-section"><div class="eyebrow">08 · WHAT TO EXPECT</div><p>${esc(g.expectations)}</p></section>
    <section class="v3-guide-section v3-note-section"><div class="eyebrow">09 · WHEN TO ASK FOR HELP</div><p>${esc(g.seekHelp)}</p></section>
    <section class="v3-guide-section"><div class="eyebrow">KEEP EXPLORING</div><h2>Related guides</h2><div class="v3-related-grid">${g.related.map(id=>window.ASCEND_GUIDES.find(x=>x.id===id)).filter(Boolean).map(x=>`<button class="v3-related-card" data-v3-open-guide="${x.id}"><span>${x.icon}</span><b>${esc(x.title)}</b><small>Open guide ↗</small></button>`).join('')}</div></section>
    <div class="v3-bottom-actions"><button class="btn secondary" data-page="guides">All guides</button><button class="btn primary" data-v3-action="mark-guide-complete" data-guide-id="${g.id}">Mark all steps complete</button></div>
    <p class="v3-library-note">This guide offers general educational information only. It does not diagnose a health condition or replace advice from a qualified professional.</p>
  </div>`;
}
const basePageSettings=pageSettings;
function v3SettingsPanel(){
  const selected=state.personalization.selectedCategories.map(id=>V3_CATEGORIES.find(c=>c.id===id)).filter(Boolean);
  const focus=V3_CATEGORIES.find(c=>c.id===state.personalization.mainFocus);
  return `<section class="v3-settings-card"><div><div class="eyebrow">ASCEND 3.3 · PERSONALIZATION</div><h2>Your focus & setup</h2><p>${focus?`Main Focus: <b>${esc(focus.label)}</b>.`:'You have not chosen a Main Focus yet.'} ${selected.length} interests selected.</p><div class="v3-chip-row">${selected.map(c=>`<span class="v3-chip">${c.icon} ${esc(c.label)}</span>`).join('')||'<span class="muted-copy">No interests selected yet.</span>'}</div></div><button class="btn secondary" data-page="personalize">Edit personalization ↗</button><div class="v3-settings-divider"></div><div><b>Replay onboarding tutorial</b><p>Take the guided tour again without losing your saved preferences or progress.</p></div><button class="btn secondary small" data-v3-action="replay-onboarding">Replay tutorial ↗</button></section>
  <section class="v3-settings-card"><div><div class="eyebrow">FUTURE FEATURE</div><h2>Optional photo guidance</h2><p>Photo-based skincare guidance is planned for a future release. It is not active in this version, and no photo upload or scanner is available.</p></div><span class="v3-status-pill">PLANNED · NOT ACTIVE</span></section>`;
}
RENDERERS.personalize=pagePersonalize;
RENDERERS.guides=pageGuides;
RENDERERS.guideDetail=guideDetailPage;
RENDERERS.facecare=function(){
  const skin=window.ASCEND_GUIDES.filter(g=>g.category==='Skincare');
  return `<div class="page-view v3-page">${header('A SIMPLE, NO-PRESSURE GUIDE','Face & skin <em>care.</em>','Choose a topic for practical, age-appropriate general information. Your face does not need a score.')}
    <div class="notice-card"><span>✦</span><div><b>Care, not comparison.</b><p>This guide focuses on skin comfort and practical habits. It does not judge appearance, rank facial features or diagnose conditions.</p></div></div>
    <div class="v3-guide-grid">${skin.map(g=>v3GuideCard(g)).join('')}</div>
    <section class="v3-settings-card"><div><div class="eyebrow">FUTURE FEATURE</div><h2>Photo-based skincare guidance</h2><p>An optional, consent-first photo feature is planned for later. It is not available here and this page will not request or upload images.</p></div><span class="v3-status-pill">COMING LATER</span></section>
  </div>`;
};
RENDERERS.settings=function(){return basePageSettings().replace('<div class="settings-grid">',`${v3SettingsPanel()}<div class="settings-grid">`).replace('About ASCEND 3.2','About ASCEND 3.3').replace('ASCEND 3.2 —','ASCEND 3.3 —');};
const basePageRoutines=pageRoutines;
function v3FocusRoutine(){
  const focus=state.personalization.mainFocus;const guide=window.ASCEND_GUIDES.find(g=>g.id===focus);
  if(!guide)return '';
  return `<section class="v3-focus-routine"><div class="eyebrow">BASED ON YOUR MAIN FOCUS</div><div><b>${esc(guide.title)} · a small next step</b><p>${esc(guide.steps[0]?.[1]||guide.summary)}</p></div><button class="btn secondary small" data-v3-open-guide="${guide.id}">Open guide ↗</button></section>`;
}
RENDERERS.routines=function(){return basePageRoutines().replace('</header>',`</header>${v3FocusRoutine()}`);};
const basePageProgress=pageProgress;
RENDERERS.progress=function(){
  const base=basePageProgress();const completed=window.ASCEND_GUIDES.filter(g=>v3Progress(g).pct===100).sort((a,b)=>(a.id===state.personalization.mainFocus?-1:0)-(b.id===state.personalization.mainFocus?-1:0));const inProgress=window.ASCEND_GUIDES.filter(g=>v3Progress(g).pct>0&&v3Progress(g).pct<100).sort((a,b)=>(a.id===state.personalization.mainFocus?-1:0)-(b.id===state.personalization.mainFocus?-1:0));
  const block=`<section class="v3-section"><div class="v3-section-heading"><div><div class="eyebrow">GUIDE ACTIVITY</div><h2>Your learning progress</h2><p>Steps you have chosen to complete, saved on this device.</p></div><button class="text-link" data-page="guides">Open guide library ↗</button></div><div class="v3-library-collection-grid"><div class="v3-library-collection"><b>Completed guides <span>${completed.length}</span></b>${completed.length?`<div class="v3-mini-guide-list">${completed.map(g=>`<button data-v3-open-guide="${g.id}"><span>✓</span><b>${esc(g.title)}</b><small>Review ↗</small></button>`).join('')}</div>`:'<p class="muted-copy">Completed guides will appear here.</p>'}</div><div class="v3-library-collection"><b>In progress <span>${inProgress.length}</span></b>${inProgress.length?`<div class="v3-mini-guide-list">${inProgress.map(g=>`<button data-v3-open-guide="${g.id}"><span>${v3Progress(g).pct}%</span><b>${esc(g.title)}</b><small>Continue ↗</small></button>`).join('')}</div>`:'<p class="muted-copy">Start a guide and check off a step to track it here.</p>'}</div></div></section>`;
  return base.slice(0,base.lastIndexOf('</div>'))+block+'</div>';
};

function onboardingContent(){
  const step=window.ASCEND_ONBOARDING_STEP||0;const selected=state.personalization.selectedCategories;const focus=state.personalization.mainFocus;
  const heading=['Welcome to ASCEND','Choose what matters to you','Set your Main Focus','Shape your dashboard','A quick tour','Your space is ready'][step];
  let body='';
  if(step===0) body=`<div class="v3-onboard-visual"><div class="v3-orbit orbit-one"></div><div class="v3-orbit orbit-two"></div><div class="v3-onboard-symbol">A</div></div><p>ASCEND is a personal space for practical guides, routines and goals. You choose what belongs here, and your setup can change as you do.</p><div class="v3-onboard-points"><span>✦ Your priorities</span><span>☷ Useful guides</span><span>✓ Progress you control</span></div>`;
  if(step===1) body=`<p>Select more than one area. There is no right answer, and you can edit this list later.</p><div class="v3-onboard-category-grid">${V3_CATEGORIES.map(c=>`<label class="v3-onboard-category ${selected.includes(c.id)?'is-selected':''}"><input type="checkbox" data-v3-interest="${c.id}" ${selected.includes(c.id)?'checked':''}><span>${c.icon}</span><b>${esc(c.label)}</b><small>${selected.includes(c.id)?'Selected':'Add interest'}</small></label>`).join('')}</div><div class="v3-onboard-hint">${selected.length} selected · choose at least one to continue</div>`;
  if(step===2) body=`<p>Pick one of your selected areas to receive priority on your dashboard. Every other selection remains available.</p>${selected.length?`<div class="v3-onboard-focus-list">${selected.map(id=>{const c=V3_CATEGORIES.find(x=>x.id===id);return `<label class="v3-focus-option ${focus===id?'is-active':''}"><input type="radio" name="v3-onboard-focus" data-v3-focus="${id}" ${focus===id?'checked':''}><span class="v3-option-icon">${c.icon}</span><span><b>${esc(c.label)}</b><small>${focus===id?'Your Main Focus':'Set as Main Focus'}</small></span><span class="v3-radio-mark"></span></label>`;}).join('')}</div>`:'<p class="v3-onboard-hint">Go back and select at least one interest first.</p>'}`;
  if(step===3) body=`<p>Choose which sections you want to see on your overview. You can change these switches at any time in My Focus.</p><div class="v3-dashboard-options">${[['focus','Main Focus card','Your current priority.'],['recommendations','Recommended guides','Guides based on your interests.'],['recent','Recently opened','Continue guides you visited.'],['otherInterests','Other interests','Your additional selected areas.']].map(([id,label,desc])=>`<label class="v3-setting-toggle"><span><b>${label}</b><small>${desc}</small></span><input type="checkbox" data-v3-dashboard="${id}" ${state.personalization.dashboardSections[id]?'checked':''}></label>`).join('')}</div>`;
  if(step===4) body=`<div class="v3-tour-list"><div><span>01</span><section><b>Personalized dashboard</b><p>Your Main Focus and recommendations appear on Overview.</p></section></div><div><span>02</span><section><b>Guide library</b><p>Open a guide for explanations, steps, routines and related topics.</p></section></div><div><span>03</span><section><b>Progress & saved guides</b><p>Check off steps and save guides. Your progress stays on this device.</p></section></div><div><span>04</span><section><b>Settings</b><p>Replay this tour, edit interests, change your focus or export a backup.</p></section></div></div>`;
  if(step===5){const main=V3_CATEGORIES.find(c=>c.id===focus);body=`<div class="v3-onboard-finish"><div class="v3-onboard-symbol">✓</div><p>Your workspace is configured. Your Main Focus is <b>${esc(main?.label||'not set')}</b>, with ${selected.length} selected interests.</p><p>You can change your setup whenever you need to. Start with one guide and take it at your own pace.</p></div>`;}
  const back=step>0?'<button class="btn secondary" data-v3-action="onboarding-back">Back</button>':'<span></span>';
  const nextLabel=step===5?'Open my dashboard':'Continue';
  const disabled=(step===1&&selected.length===0)||(step===2&&(!focus||!selected.includes(focus)));
  return `<div class="v3-onboard-head"><span class="eyebrow">ASCEND · FIRST-TIME SETUP</span><span class="v3-onboard-step">${step+1} / 6</span></div><div class="v3-onboard-progress">${Array.from({length:6},(_,i)=>`<span class="${i<=step?'active':''}"></span>`).join('')}</div><div class="v3-onboard-body"><div class="eyebrow">${['START HERE','YOUR INTERESTS','YOUR PRIORITY','YOUR EXPERIENCE','THE BASICS','READY WHEN YOU ARE'][step]}</div><h2 id="modalTitle">${heading}</h2>${body}</div><div class="v3-onboard-footer">${back}<button class="btn primary" data-v3-action="${step===5?'onboarding-finish':'onboarding-next'}" ${disabled?'disabled':''}>${nextLabel} ↗</button></div>`;
}
window.ASCEND_ONBOARDING_STEP=0;
function openV3Onboarding(replay=false){window.ASCEND_ONBOARDING_STEP=0;$('#modal').classList.add('v3-onboarding-modal');$('#modal').innerHTML=onboardingContent();$('#modalBackdrop').classList.remove('hidden');$('#modal').classList.remove('hidden');$('#modal').setAttribute('aria-labelledby','modalTitle');$('#modal').setAttribute('aria-label','ASCEND onboarding tutorial');if(replay)toast('Tutorial reopened. Your saved progress is unchanged.');}
function refreshOnboarding(){const modal=$('#modal');if(!modal.classList.contains('hidden')&&modal.classList.contains('v3-onboarding-modal'))modal.innerHTML=onboardingContent();}
function finishV3Onboarding(){state.personalization.onboardingComplete=true;state.personalization.onboardingCompletedAt=new Date().toISOString();save();$('#modal').classList.add('hidden');$('#modalBackdrop').classList.add('hidden');$('#modal').classList.remove('v3-onboarding-modal');navigate('home');toast('Your ASCEND space is ready.');}
function toggleV3Interest(id,checked){
  if(!V3_CATEGORIES.some(c=>c.id===id))return;
  const current=state.personalization.selectedCategories;
  if(checked&&!current.includes(id))current.push(id);
  if(!checked){state.personalization.selectedCategories=current.filter(x=>x!==id);if(state.personalization.mainFocus===id)state.personalization.mainFocus=state.personalization.selectedCategories[0]||'';}
  if(checked&&!state.personalization.mainFocus)state.personalization.mainFocus=id;
  save();
  if(activePage==='personalize'||activePage==='guides'||activePage==='facecare'){renderPage();}
  else refreshOnboarding();
}
function setV3Focus(id){if(!state.personalization.selectedCategories.includes(id))return;state.personalization.mainFocus=id;save();if(activePage==='personalize')renderPage();else refreshOnboarding();}
function setV3DashboardSection(id,checked){if(!(id in state.personalization.dashboardSections))return;state.personalization.dashboardSections[id]=checked;save();if(activePage==='personalize')renderPage();else refreshOnboarding();}
function openV3Guide(id){const g=window.ASCEND_GUIDES.find(x=>x.id===id);if(!g)return;state.activeGuideId=id;state.recentGuides=[id,...state.recentGuides.filter(x=>x!==id)].slice(0,8);save();navigate('guideDetail');}
function toggleV3Save(id){if(!window.ASCEND_GUIDES.some(g=>g.id===id))return;if(state.savedGuides.includes(id))state.savedGuides=state.savedGuides.filter(x=>x!==id);else state.savedGuides.unshift(id);save();renderPage();toast(state.savedGuides.includes(id)?'Guide saved.':'Guide removed from saved guides.');}
function completeV3Step(id,index,checked){const g=window.ASCEND_GUIDES.find(x=>x.id===id);if(!g||index<0||index>=g.steps.length)return;state.guideProgress[id]??={completedSteps:[]};let steps=state.guideProgress[id].completedSteps;if(!Array.isArray(steps))steps=[];steps=checked?[...new Set([...steps,index])]:steps.filter(x=>x!==index);state.guideProgress[id]={completedSteps:steps,updatedAt:new Date().toISOString()};addActivity(`${checked?'Completed':'Reopened'}: ${g.title} · Step ${index+1}`,'guide');save();renderPage();}
function handleV3Action(name,button){
  switch(name){
    case 'replay-onboarding':openV3Onboarding(true);break;
    case 'onboarding-next':if(window.ASCEND_ONBOARDING_STEP===1&&!state.personalization.selectedCategories.length){toast('Select at least one interest to continue.');return;}if(window.ASCEND_ONBOARDING_STEP===2&&!state.personalization.mainFocus){toast('Choose one Main Focus to continue.');return;}window.ASCEND_ONBOARDING_STEP=Math.min(5,window.ASCEND_ONBOARDING_STEP+1);refreshOnboarding();break;
    case 'onboarding-back':window.ASCEND_ONBOARDING_STEP=Math.max(0,window.ASCEND_ONBOARDING_STEP-1);refreshOnboarding();break;
    case 'onboarding-finish':finishV3Onboarding();break;
    case 'toggle-save':toggleV3Save(button.dataset.guideId);break;
    case 'mark-guide-complete':{const id=button.dataset.guideId;const g=window.ASCEND_GUIDES.find(x=>x.id===id);if(!g)return;state.guideProgress[id]={completedSteps:g.steps.map((_,i)=>i),updatedAt:new Date().toISOString()};addActivity(`Completed guide: ${g.title}`,'guide');save();renderPage();toast('Guide marked complete.');break;}
    case 'clear-guide-progress':{const id=button.dataset.guideId;if(confirm('Clear progress for this guide?')){delete state.guideProgress[id];save();renderPage();}break;}
    default:return;
  }
}
document.addEventListener('click',event=>{
  const open=event.target.closest('[data-v3-open-guide]');if(open){event.preventDefault();openV3Guide(open.dataset.v3OpenGuide);return;}
  const actionButton=event.target.closest('[data-v3-action]');if(actionButton){event.preventDefault();handleV3Action(actionButton.dataset.v3Action,actionButton);return;}
});
document.addEventListener('change',event=>{
  const interest=event.target.closest('[data-v3-interest]');if(interest){toggleV3Interest(interest.dataset.v3Interest,interest.checked);return;}
  const focus=event.target.closest('[data-v3-focus]');if(focus){setV3Focus(focus.dataset.v3Focus);return;}
  const dashboard=event.target.closest('[data-v3-dashboard]');if(dashboard){setV3DashboardSection(dashboard.dataset.v3Dashboard,dashboard.checked);return;}
  const step=event.target.closest('[data-v3-step]');if(step){completeV3Step(step.dataset.v3Step,Number(step.dataset.stepIndex),step.checked);return;}
});
document.addEventListener('input',event=>{
  if(event.target.id==='v3GuideSearch'){
    const q=event.target.value.trim().toLowerCase();
    $$('#v3GuideGrid .v3-guide-card').forEach((card,index)=>{const g=window.ASCEND_GUIDES[index];const hay=`${g.title} ${g.category} ${g.summary}`.toLowerCase();card.hidden=!hay.includes(q);});
  }
});

// Import old backups without losing V3.3 defaults or existing V3.2 data.
importFile=function(file){
  if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const parsed=JSON.parse(reader.result);if(!parsed||typeof parsed!=='object')throw new Error('Invalid backup');state={...defaults(),...parsed,version:'3.3',profile:{...defaults().profile,...(parsed.profile||{})},preferences:{...defaults().preferences,...(parsed.preferences||{})},wellness:{...defaults().wellness,...(parsed.wellness||{})}};ensureV3State();save();renderNav();renderPage();toast('Backup imported.');}catch(error){toast('That file could not be imported.');}};reader.readAsText(file);
};
const originalAction=action;
action=function(name){
  if(name==='reset-data'){
    if(!confirm('Reset ASCEND data saved in this browser? Export a backup first if you want to keep it.'))return;
    localStorage.removeItem(STORAGE_KEY);state=defaults();ensureV3State();save();renderNav();renderPage();toast('Local data reset.');openV3Onboarding(false);return;
  }
  originalAction(name);
};

// Update branding and show onboarding only when the user has not completed it.
const footerVersion=$('.app-footer span:first-child b');if(footerVersion)footerVersion.textContent='3.3';
renderNav();renderPage();save();
if(!state.personalization.onboardingComplete) window.setTimeout(()=>openV3Onboarding(false),160);
