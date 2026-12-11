/* ASCEND 3.6 — focused home, simpler navigation and chapter-at-a-time guides. */
'use strict';

const V36_PRIMARY_GROUPS = [
  {label:'HOME', items:[['home','Overview','⌂']]},
  {label:'EXPLORE', items:[['guides','Guide library','☷'],['facecare','Face & skin care','◉']]},
  {label:'DAILY LIFE', items:[['routines','Routines','◷'],['wellness','Wellness','◌']]},
  {label:'MY SPACE', items:[['personalize','My focus','✦'],['progress','Progress','↗'],['goals','Goals','◎']]}
];
const V36_MORE_LINKS = [['skincare','Skincare','✧'],['grooming','Grooming','✂'],['style','Wardrobe & style','◈'],['collection','Collection','▤'],['guide','Quick guide','?']];
const V36_CHAPTERS = [['overview','Overview'],['understanding','Understand the topic'],['prepare','Before you begin'],['methods','Approaches'],['steps','Step-by-step'],['routine','Daily routine'],['mistakes','Common mistakes'],['expectations','Realistic progress'],['troubleshooting','Troubleshooting'],['support','When to get support'],['faq','Questions'],['related','Related guides']];

// Preserve the V3.4 localStorage schema and only change the release label.
state.version = '3.6';
const v36OriginalSave = save;
save = function(){ state.version = '3.6'; return v36OriginalSave(); };

function v36NavGroupMarkup(group){
  return `<section class="nav-group"><div class="nav-label">${esc(group.label)}</div>${group.items.map(([id,label,icon])=>navButton(id,label,icon)).join('')}</section>`;
}
const v36OriginalRenderNav = renderNav;
renderNav = function(){
  v36OriginalRenderNav();
  const side = $('#sideNav');
  if(side){
    side.innerHTML = V36_PRIMARY_GROUPS.map(v36NavGroupMarkup).join('') +
      `<details class="v36-more-tools"><summary><span class="v36-more-icon">＋</span><span>More tools</span><span class="v36-more-chevron">⌄</span></summary><div>${V36_MORE_LINKS.map(([id,label,icon])=>navButton(id,label,icon)).join('')}</div></details>` +
      `<section class="nav-group settings-nav"><div class="nav-label">PREFERENCES</div>${navButton('settings','Settings','⚙')}</section>`;
  }
  const mobile = $('#mobileNav');
  if(mobile){
    mobile.innerHTML = [['home','Home','⌂'],['guides','Guides','☷'],['routines','Routines','◷']].map(([id,label,icon])=>navButton(id,label,icon,true)).join('') +
      `<button class="nav-item v34-more-nav" type="button" data-v34-more><span class="nav-icon">＋</span><span>More</span></button>`;
  }
  const brand = $('.brand-name small'); if(brand) brand.textContent = 'PERSONAL SPACE · 3.6';
  const footer = $('.app-footer span:first-child b'); if(footer) footer.textContent = '3.6';
  const title = document.querySelector('title'); if(title) title.textContent = 'ASCEND 3.6 — Your personal space';
  const labels = {home:'OVERVIEW',guides:'GUIDE LIBRARY',guideDetail:'YOUR GUIDE',personalize:'MY FOCUS',routines:'DAILY ROUTINES',wellness:'WELLNESS',progress:'PROGRESS',goals:'GOALS',settings:'SETTINGS',facecare:'FACE & SKIN CARE',skincare:'SKINCARE',grooming:'GROOMING',style:'STYLE',collection:'COLLECTION',guide:'QUICK GUIDE'};
  const current = $('#currentSection'); if(current) current.textContent = labels[activePage] || 'OVERVIEW';
};

function v36OpenMoreMenu(){
  const primary = V36_PRIMARY_GROUPS.map(group => `<section class="v34-more-group"><b>${esc(group.label)}</b>${group.items.map(([id,label,icon])=>`<button data-page="${id}"><span>${icon}</span>${esc(label)}<i>↗</i></button>`).join('')}</section>`).join('');
  const more = `<section class="v34-more-group"><b>MORE TOOLS</b>${V36_MORE_LINKS.map(([id,label,icon])=>`<button data-page="${id}"><span>${icon}</span>${esc(label)}<i>↗</i></button>`).join('')}</section>`;
  $('#modal').classList.add('v34-mobile-more-modal');
  $('#modal').innerHTML = `<div class="v34-more-head"><div><span class="eyebrow">YOUR ASCEND SPACE</span><h2>More sections</h2><p>Everything else, kept neatly out of the way.</p></div><button type="button" data-v34-close-more aria-label="Close menu">×</button></div><div class="v34-more-grid">${primary}${more}<section class="v34-more-group"><b>PREFERENCES</b><button data-page="settings"><span>⚙</span>Settings<i>↗</i></button></section></div>`;
  $('#modalBackdrop').classList.remove('hidden'); $('#modal').classList.remove('hidden');
}
v34OpenMobileMore = v36OpenMoreMenu;

function v36HomePage(){
  const name = (state.profile?.name || '').trim();
  const selected = state.personalization?.selectedCategories || [];
  const focus = V3_CATEGORIES.find(c=>c.id===state.personalization?.mainFocus);
  const focusGuide = focus ? window.ASCEND_GUIDES.find(g=>g.id===focus.id) : null;
  const recentGuide = (state.recentGuides||[]).map(id=>window.ASCEND_GUIDES.find(g=>g.id===id)).find(Boolean);
  const recommended = typeof v3RecommendedGuides === 'function' ? v3RecommendedGuides() : window.ASCEND_GUIDES;
  const nextGuide = recentGuide || recommended.find(g=>v34Progress(g).pct<100) || recommended[0] || window.ASCEND_GUIDES[0];
  const nextProgress = nextGuide ? v34Progress(nextGuide) : {done:0,total:0,pct:0};
  const doneTasks = state.tasks.filter(t=>t.done).length;
  const nextTask = state.tasks.find(t=>!t.done);
  const interestChips = selected.map(id=>V3_CATEGORIES.find(c=>c.id===id)).filter(Boolean).filter(c=>c.id!==focus?.id).slice(0,4);
  const focusMarkup = focus ? `
    <section class="v36-focus-panel"><div class="v36-focus-main"><span class="eyebrow">YOUR MAIN FOCUS</span><div class="v36-focus-title"><span class="v36-focus-icon">${focus.icon}</span><div><h2>${esc(focus.label)}</h2><p>${esc(focus.description)}</p></div></div>
    ${interestChips.length?`<div class="v36-interest-row">${interestChips.map(c=>`<span>${c.icon} ${esc(c.label)}</span>`).join('')}${selected.length>5?`<span>+${selected.length-5} more</span>`:''}</div>`:''}</div>
    <div class="v36-focus-actions">${focusGuide?`<button class="btn primary" data-v3-open-guide="${focusGuide.id}">Open focus guide ↗</button>`:`<button class="btn primary" data-page="guides">Explore guides ↗</button>`}<button class="btn secondary small" data-page="personalize">Edit focus</button></div></section>` : `
    <section class="v36-focus-panel v36-focus-empty"><div><span class="eyebrow">MAKE THIS SPACE YOURS</span><h2>Choose what matters to you.</h2><p>Select a few interests and choose one Main Focus. You can change it whenever you like.</p></div><button class="btn primary" data-page="personalize">Set up my focus ↗</button></section>`;
  const continueMarkup = nextGuide ? `
    <section class="v36-home-card v36-continue-card"><div class="v36-card-heading"><div><span class="eyebrow">${recentGuide?'PICK UP WHERE YOU LEFT OFF':'A GOOD PLACE TO START'}</span><h2>${recentGuide?'Continue learning':'A guide for your next step'}</h2></div><button class="text-link" data-page="guides">All guides ↗</button></div>
    <div class="v36-guide-preview"><div class="v36-guide-preview-icon" data-tone="${v34CategoryTone(nextGuide.category)}">${nextGuide.icon}</div><div class="v36-guide-preview-copy"><small>${esc(nextGuide.category)} · ${esc(nextGuide.level)}</small><b>${esc(nextGuide.title)}</b><p>${esc(nextGuide.summary)}</p><div class="v36-guide-preview-progress"><span><i style="width:${nextProgress.pct}%"></i></span><small>${nextProgress.done}/${nextProgress.total} steps</small></div></div><button class="btn primary small" data-v3-open-guide="${nextGuide.id}">Open ↗</button></div></section>` : '';
  const todayMarkup = `
    <section class="v36-home-card v36-today-card"><div class="v36-card-heading"><div><span class="eyebrow">A SIMPLE CHECK-IN</span><h2>Today</h2></div><button class="text-link" data-page="routines">Routines ↗</button></div>
    <div class="v36-today-summary"><strong>${doneTasks}<span>/${state.tasks.length}</span></strong><div><b>tasks completed</b><small>Keep it flexible. You can change your list whenever you need.</small></div></div>
    ${nextTask?`<label class="v36-next-task"><input type="checkbox" data-task-check="${esc(nextTask.id)}"><span><b>${esc(nextTask.text)}</b><small>${esc(nextTask.detail||nextTask.area)}</small></span></label>`:`<div class="v36-all-done"><span>✓</span><b>Your list is clear for now.</b></div>`}</section>`;
  return `<div class="page-view v3-page v34-page v36-home-page"><header class="v36-home-header"><div><span class="eyebrow">YOUR PERSONAL SPACE · ${niceDate(new Date(),{weekday:'long',month:'long',day:'numeric'}).toUpperCase()}</span><h1>${name?`Welcome back, <em>${esc(name)}</em>.`:'A little better, at your own pace.'}</h1><p>A clear place for your next useful step. Nothing more than you need today.</p></div><button class="btn secondary small" data-page="personalize">Personalize ↗</button></header>
    ${focusMarkup}<div class="v36-home-grid">${continueMarkup}${todayMarkup}</div>
    <section class="v36-explore-row"><div><span class="eyebrow">WHEN YOU NEED IT</span><h2>Go somewhere useful.</h2></div><div class="v36-explore-actions"><button data-page="guides"><span>☷</span><b>Explore guides</b><i>↗</i></button><button data-page="routines"><span>◷</span><b>Manage routines</b><i>↗</i></button><button data-page="progress"><span>↗</span><b>View progress</b><i>↗</i></button></div></section></div>`;
}

function v36LibraryPage(){
  const guides = window.ASCEND_GUIDES || [];
  const categories = [...new Set(guides.map(g=>g.category))].sort((a,b)=>a.localeCompare(b));
  return `<div class="page-view v3-page v34-page v36-library-page">${header('A CLEAR PLACE TO LEARN','Guide <em>library.</em>','Find one useful topic, open its guide and work through it at your own pace.')}
    <div class="v36-library-toolbar"><label class="v36-search-field"><span>⌕</span><input id="v36GuideSearch" type="search" placeholder="Search a topic or guide…" aria-label="Search guides"><kbd>/</kbd></label>
    <label class="v36-select-field"><span>Category</span><select id="v36CategoryFilter"><option value="all">All categories</option>${categories.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('')}</select></label>
    <label class="v36-select-field"><span>Status</span><select id="v36StatusFilter"><option value="all">All guides</option><option value="not-started">Not started</option><option value="in-progress">In progress</option><option value="completed">Completed</option><option value="saved">Saved</option></select></label></div>
    <div class="v36-library-summary"><div><b id="v36ResultCount">${guides.length} guides</b><span>Short, practical learning paths for different parts of everyday life.</span></div><label>Sort <select id="v36GuideSort"><option value="recommended">Recommended</option><option value="az">A to Z</option><option value="progress">Most progress</option><option value="new">Not started first</option></select></label></div>
    <div class="v34-guide-grid v36-guide-grid" id="v36GuideGrid">${guides.map(v34GuideCard).join('')}</div>
    <div class="v36-no-results" id="v36NoResults" hidden><b>No guides found.</b><p>Try another search or clear one of the filters.</p><button class="btn secondary small" type="button" data-v36-clear-filters>Clear filters</button></div>
    <div class="v34-library-footnote"><span>ⓘ</span><p>Guides provide general educational information. Health-related content is not a diagnosis or a substitute for advice from a qualified professional.</p></div></div>`;
}

function v36ApplyGuideFilters(){
  const grid=$('#v36GuideGrid'); if(!grid)return;
  const query=($('#v36GuideSearch')?.value||'').trim().toLowerCase();
  const category=$('#v36CategoryFilter')?.value||'all';
  const status=$('#v36StatusFilter')?.value||'all';
  const sort=$('#v36GuideSort')?.value||'recommended';
  const items=$$('.v34-guide-card',grid).map(card=>({card,guide:window.ASCEND_GUIDES.find(g=>g.id===card.querySelector('[data-v3-open-guide]')?.dataset.v3OpenGuide)})).filter(x=>x.guide);
  let visible=0;
  items.forEach(({card,guide})=>{
    const progress=v34Progress(guide),isSaved=state.savedGuides.includes(guide.id);
    const searchable=[guide.title,guide.summary,guide.category,guide.level,...(guide.understanding||[]),...(guide.steps||[]).flat()].join(' ').toLowerCase();
    const statusMatch=status==='all'||(status==='saved'&&isSaved)||(status==='completed'&&progress.pct===100)||(status==='in-progress'&&progress.pct>0&&progress.pct<100)||(status==='not-started'&&progress.pct===0);
    const match=(!query||searchable.includes(query))&&(category==='all'||guide.category===category)&&statusMatch;
    card.hidden=!match;if(match)visible++;
  });
  const sorted=items.filter(x=>!x.card.hidden);
  sorted.sort((a,b)=>sort==='az'?a.guide.title.localeCompare(b.guide.title):sort==='progress'?v34Progress(b.guide).pct-v34Progress(a.guide).pct:sort==='new'?v34Progress(a.guide).pct-v34Progress(b.guide).pct:0);
  sorted.forEach(x=>grid.appendChild(x.card));
  const count=$('#v36ResultCount');if(count)count.textContent=`${visible} ${visible===1?'guide':'guides'}`;
  const emptyState=$('#v36NoResults');if(emptyState)emptyState.hidden=visible!==0;
}

function v36GuideDetailPage(){
  const guide=window.ASCEND_GUIDES.find(g=>g.id===state.activeGuideId)||window.ASCEND_GUIDES[0];
  if(!guide)return `<div class="page-view">${empty('Guide unavailable','This guide could not be found.','<button class="btn primary" data-page="guides">Back to guides</button>')}</div>`;
  let html=v34RenderDetail(guide);
  const saved=state.guideProgress[guide.id]||{};
  const active=V36_CHAPTERS.some(([id])=>id===saved.activeChapter)?saved.activeChapter:'overview';
  html=html.replace('class="page-view v3-page v34-page v34-detail-page"',`class="page-view v3-page v34-page v34-detail-page v36-single-chapter" data-v36-current-chapter="${active}"`);
  html=html.replace(/<section class="v34-chapter([^\"]*)" id="v34-ch-([^\"]+)"/g,(match,extra,id)=>`<section class="v34-chapter${extra} ${id===active?'v36-current-chapter':''}" id="v34-ch-${id}" data-v36-chapter-section="${id}"`);
  const index=V36_CHAPTERS.findIndex(([id])=>id===active),previous=index>0?V36_CHAPTERS[index-1]:null,next=index<V36_CHAPTERS.length-1?V36_CHAPTERS[index+1]:null;
  const chapterNav=`<nav class="v36-chapter-navigation" aria-label="Guide chapter navigation"><button class="btn secondary small" data-v36-chapter-nav="${previous?'previous':'none'}" ${previous?'':'disabled'}>${previous?'← '+esc(previous[1]):'First chapter'}</button><span>Chapter ${index+1} of ${V36_CHAPTERS.length}</span><button class="btn primary small" data-v36-chapter-nav="${next?'next':'none'}" ${next?'':'disabled'}>${next?'Next: '+esc(next[1])+' →':'End of guide'}</button></nav>`;
  return html.replace('<div class="v34-finish-row">',`${chapterNav}<div class="v34-finish-row">`);
}

RENDERERS.home=v36HomePage;
RENDERERS.guides=v36LibraryPage;
RENDERERS.guideDetail=v36GuideDetailPage;

const v36OriginalRenderPage=renderPage;
renderPage=function(){v36OriginalRenderPage();if(activePage==='home')stopCarousel();};

document.addEventListener('input',event=>{if(event.target.id==='v36GuideSearch')v36ApplyGuideFilters();});
document.addEventListener('change',event=>{if(['v36CategoryFilter','v36StatusFilter','v36GuideSort'].includes(event.target.id))v36ApplyGuideFilters();});
document.addEventListener('click',event=>{
  const chapter=event.target.closest('[data-v34-chapter]');
  if(chapter){const guideId=chapter.dataset.guideId;if(guideId){state.guideProgress[guideId]??={completedSteps:[]};state.guideProgress[guideId].activeChapter=chapter.dataset.v34Chapter;save();}requestAnimationFrame(()=>{renderPage();window.scrollTo({top:0,behavior:'auto'});});return;}
  const nav=event.target.closest('[data-v36-chapter-nav]');
  if(nav&&nav.dataset.v36ChapterNav!=='none'){
    const guideId=state.activeGuideId,current=state.guideProgress[guideId]?.activeChapter||'overview',index=V36_CHAPTERS.findIndex(([id])=>id===current),target=V36_CHAPTERS[index+(nav.dataset.v36ChapterNav==='next'?1:-1)];
    if(target){state.guideProgress[guideId]??={completedSteps:[]};state.guideProgress[guideId].activeChapter=target[0];save();renderPage();window.scrollTo({top:0,behavior:'auto'});}return;
  }
  if(event.target.closest('[data-v36-clear-filters]')){if($('#v36GuideSearch'))$('#v36GuideSearch').value='';if($('#v36CategoryFilter'))$('#v36CategoryFilter').value='all';if($('#v36StatusFilter'))$('#v36StatusFilter').value='all';if($('#v36GuideSort'))$('#v36GuideSort').value='recommended';v36ApplyGuideFilters();}
});
document.addEventListener('keydown',event=>{if(event.key==='/'&&!event.ctrlKey&&!event.metaKey&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)&&activePage==='guides'){event.preventDefault();$('#v36GuideSearch')?.focus();}});

if(typeof v34ApplyPalette==='function')v34ApplyPalette();
renderNav();
renderPage();
