/* ASCEND 3.9 — simpler themes, discoverable assistant and image-led guide reading. */
'use strict';

function v39EnsureState(){
  state.version='3.9';
  state.appearance={palette:'ember',...(state.appearance||{})};
  if(!state.appearance.accentOverride && state.appearance.customColors?.accent){
    state.appearance.accentOverride=state.appearance.customColors.accent;
  }
  // V3.9 deliberately simplifies the former seven-control editor to one accent color.
  // Preserve the old saved-theme data for backup compatibility, but use V3.4 surfaces.
  state.appearance.customColors=null;
  state.preferences={...(state.preferences||{}),textScale:Number(state.preferences?.textScale)||110};
  state.preferences.textScale=Math.max(90,Math.min(125,state.preferences.textScale));
  state.appearance.savedThemes=Array.isArray(state.appearance.savedThemes)?state.appearance.savedThemes:[];
}
v39EnsureState();

const v39PreviousSave=save;
save=function(){
  state.version='3.9';
  const result=v39PreviousSave();
  state.version='3.9';
  if(result){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch(error){console.warn('ASCEND could not persist the V3.9 marker.',error);}}
  return result;
};

const V39_THEME_ACCENTS={
  ember:{dark:'#d99870',light:'#b97550'},
  lavender:{dark:'#b7a0df',light:'#8b6ab9'},
  forest:{dark:'#91b89d',light:'#5d946d'},
  sandstone:{dark:'#c6a77b',light:'#a07c4c'},
  midnight:{dark:'#92afc3',light:'#6e8fa6'},
  rose:{dark:'#d29bad',light:'#ad7187'}
};
const V39_GUIDE_IMAGES={
  skin:[
    ['Skincare products in soft daylight','https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85'],
    ['Simple skincare textures','https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=900&q=85'],
    ['Daily skincare essentials','https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85']
  ],
  hair:[
    ['Haircare essentials','https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=1200&q=85'],
    ['Hair styling tools','https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85'],
    ['Hair and scalp care','https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=85']
  ],
  groom:[
    ['Everyday grooming tools','https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1200&q=85'],
    ['Clean grooming setup','https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85'],
    ['Personal care details','https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?auto=format&fit=crop&w=900&q=85']
  ],
  style:[
    ['Everyday wardrobe inspiration','https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85'],
    ['Personal style details','https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85'],
    ['Wardrobe combinations','https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85']
  ],
  well:[
    ['A calm outdoor setting','https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85'],
    ['Movement and everyday wellbeing','https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=85'],
    ['A quiet space to reset','https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85']
  ],
  growth:[
    ['A bright place to learn','https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85'],
    ['Notes and planning','https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=85'],
    ['A fresh start outdoors','https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85']
  ]
};

function v39ApplyAccent(hex){
  const color=v38Hex(hex,'#d99870');
  const root=document.documentElement;
  root.style.setProperty('--accent',color);
  root.style.setProperty('--accent-strong',color);
  root.style.setProperty('--accent-ink',v38BestInk(color));
  root.style.setProperty('--v39-accent',color);
  const chip=$('.v39-color-chip');if(chip)chip.style.setProperty('--chip',color);
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.content=color;
  return color;
}
function v39DefaultAccent(){
  const palette=state.appearance?.palette||'ember';
  const mode=state.preferences?.theme==='light'?'light':'dark';
  return V39_THEME_ACCENTS[palette]?.[mode]||V39_THEME_ACCENTS.ember[mode];
}
function v39CurrentAccent(){return state.appearance?.accentOverride?v38Hex(state.appearance.accentOverride,v39DefaultAccent()):v39DefaultAccent();}
const v39BasePaletteApply=v34ApplyPalette;
v34ApplyPalette=function(){v39BasePaletteApply();if(state.appearance?.accentOverride)v39ApplyAccent(state.appearance.accentOverride);};
function v39ThemeCards(){
  return V34_PALETTES.map(theme=>{
    const active=state.appearance.palette===theme.id&&!state.appearance.accentOverride;
    return `<button type="button" class="v39-theme-card ${active?'is-selected':''}" data-v39-palette="${theme.id}" aria-pressed="${active}"><span class="v39-theme-art" style="--t1:${theme.swatches[0]};--t2:${theme.swatches[1]};--t3:${theme.swatches[2]}"><i></i><i></i><i></i><b>ASCEND</b></span><span class="v39-theme-label"><b>${esc(theme.name)}</b><small>${esc(theme.description)}</small></span><span class="v39-theme-check">✓</span></button>`;
  }).join('');
}
function v39SettingsPage(){
  const accent=v39CurrentAccent();
  const selected=state.appearance.accentOverride?'Custom color':(V34_PALETTES.find(p=>p.id===state.appearance.palette)?.name||'Ember');
  return `<div class="page-view v3-page v34-page v39-settings-page">
    ${header('YOUR SPACE · PERSONALIZATION','Make it feel <em>like yours.</em>','Choose a ready-made look in one click, or pick the exact accent color you want.')}
    <section class="v39-settings-section"><div class="v39-section-top"><div><span class="eyebrow">01 · READY-MADE THEMES</span><h2>Choose a theme</h2><p>Switch the whole workspace instantly. You can change it whenever you like.</p></div><span class="v39-section-icon">◈</span></div><div class="v39-theme-grid">${v39ThemeCards()}</div></section>
    <section class="v39-settings-section v39-custom-section"><div class="v39-section-top"><div><span class="eyebrow">02 · YOUR EXACT COLOR</span><h2>Pick your own accent</h2><p>Choose any color or paste a HEX code. The preview updates immediately.</p></div><span class="v39-section-icon">✳</span></div><div class="v39-custom-layout"><div class="v39-color-controls"><label class="v39-color-picker-label" for="v39AccentPicker"><span class="v39-color-chip" style="--chip:${accent}"></span><span><b>Accent color</b><small>Current: ${esc(selected)}</small></span><input id="v39AccentPicker" type="color" value="${accent}" aria-label="Choose exact accent color"></label><label class="v39-hex-field" for="v39AccentHex"><span>HEX color</span><input id="v39AccentHex" type="text" maxlength="7" value="${accent}" spellcheck="false" placeholder="#D99870"></label><div class="v39-color-actions"><button class="btn primary" type="button" data-v39-apply-accent>Use this color</button><button class="btn secondary small" type="button" data-v39-reset-accent>Use selected theme color</button></div><p class="v39-color-hint">Your custom accent is saved on this device. Text and button contrast are adjusted automatically where possible.</p></div><div class="v39-custom-preview" id="v39AccentPreview"><div class="v39-preview-window"><div class="v39-preview-sidebar"><span></span><i></i><i></i><i></i></div><div class="v39-preview-body"><small>LIVE PREVIEW</small><b>Your space.<br>Your color.</b><p>Guides, routines and ideas, in a look that feels right.</p><span class="v39-preview-cta">Explore Ascending ↗</span><div class="v39-preview-bars"><i></i><i></i><i></i></div></div></div></div></div></section>
    <section class="v39-settings-section v39-readability-section"><div class="v39-section-top"><div><span class="eyebrow">03 · READABILITY</span><h2>Text size</h2><p>Make reading comfortable across the whole website.</p></div></div><label class="v39-text-scale"><span>Text size</span><input id="v39TextScale" type="range" min="90" max="125" step="5" value="${state.preferences.textScale}"><output id="v39TextScaleValue">${state.preferences.textScale}%</output></label></section>
    <div class="v39-settings-lower"><section class="panel"><div class="panel-head"><div><h2>Personal preferences</h2><p>Your display details and preferences.</p></div></div><div class="form-field"><label for="profileName">Display name</label><input id="profileName" maxlength="40" value="${esc(state.profile.name)}" placeholder="Your name"></div><div class="form-grid"><div class="form-field"><label for="profileStyle">Style preference</label><select id="profileStyle">${['Minimal','Classic','Streetwear','Creative','Not set'].map(v=>`<option ${state.profile.style===v?'selected':''}>${v}</option>`).join('')}</select></div><div class="form-field"><label for="profileBudget">Product budget</label><select id="profileBudget">${['Affordable','Mid-range','Premium','Not set'].map(v=>`<option ${state.profile.budget===v?'selected':''}>${v}</option>`).join('')}</select></div></div><button class="btn primary" data-action="save-profile">Save preferences</button><div class="v39-setting-toggles"><label><span><b>Dark theme</b><small>Switch between light and dark mode.</small></span><input type="checkbox" id="darkTheme" ${state.preferences.theme==='dark'?'checked':''}></label><label><span><b>Reduce motion</b><small>Limit animations and transitions.</small></span><input type="checkbox" id="reduceMotion" ${state.preferences.reducedMotion?'checked':''}></label></div></section>
    <section class="panel"><div class="panel-head"><div><h2>Your data</h2><p>Your workspace data stays in this browser unless you use a connected service.</p></div></div><div class="v39-data-action"><div><b>Export a backup</b><small>Download your ASCEND data as a JSON file.</small></div><button class="btn secondary small" data-action="export">Export</button></div><div class="v39-data-action"><div><b>Import a backup</b><small>Restore an ASCEND JSON backup.</small></div><button class="btn secondary small" data-action="import">Import</button></div><div class="v39-data-action"><div><b>Reset local data</b><small>Remove your saved workspace from this browser.</small></div><button class="btn danger-outline small" data-action="reset-data">Reset</button></div><div class="v39-api-note"><b>Live assistant status</b><p id="v38SettingsApiStatus">${esc(V38_API_MESSAGE)}</p><small>Live AI and current product research require the secure server connection. GitHub Pages alone only runs the local Guide Mode.</small><button class="text-link" type="button" data-page="assistant">Open ASCEND assistant ↗</button></div></section></div>
  </div>`;
}

const v39BaseApiStatus=v38SetApiStatus;
v38SetApiStatus=function(status,message){v39BaseApiStatus(status,message);$$('.v37-chat-status').forEach(led=>{led.classList.toggle('is-live',status==='online');led.classList.toggle('is-offline',status==='offline');});const note=$('#v39AssistantModeNote');if(note)note.textContent=status==='online'?'Live AI is connected. Product research uses current web sources and citations.':'Guide Mode is active. Live AI and current product searches need the secure server connection.';};

function v39AssistantPage(){
  const suggestions=[
    ['✧','Explain something','Can you explain a topic in a simple way?'],
    ['⌕','Find products','Help me find a product that fits what I need.'],
    ['☷','Find a guide','Which Ascending guide should I start with?'],
    ['↔','Compare options','Can you compare these two options for me?']
  ];
  return `<div class="page-view v3-page v34-page v39-assistant-page">
    <header class="v39-assistant-hero"><div class="v39-assistant-orb" aria-hidden="true"><span>A</span><i></i><i></i></div><div class="v39-assistant-hero-copy"><span class="eyebrow">YOUR PERSONAL ASCENDING HELPER</span><h1>Ask <em>ASCEND.</em></h1><p>Ask naturally. Get explanations, find useful guides, explore products and follow a conversation without starting over each time.</p><div class="v39-status-line"><span class="v37-chat-status"></span><b id="v38AssistantStatus">${esc(V38_API_MESSAGE)}</b></div></div><div class="v39-assistant-hero-action"><span>ONE PLACE FOR YOUR QUESTIONS</span><b>Ask, explore<br>and understand.</b><small>Your messages stay in this browser tab, not in your workspace backup.</small></div></header>
    <section class="v39-assistant-layout"><aside class="v39-assistant-aside"><div class="v39-aside-card"><span class="eyebrow">START WITH A PROMPT</span><h2>What are you thinking about?</h2><p>Choose a starting point or write your own question.</p><div class="v39-prompt-list">${suggestions.map(([icon,label,prompt])=>`<button type="button" data-v39-suggestion="${esc(prompt)}"><span>${icon}</span><b>${esc(label)}</b><i>↗</i></button>`).join('')}</div></div><div class="v39-privacy-card"><span>◎</span><div><b>Clear about what is connected</b><p id="v39AssistantModeNote">Checking whether live AI is available. Without a connected server, the assistant uses the reviewed local guide library.</p></div></div><button type="button" class="v39-back-care" data-page="facecare">Explore Face & Skin ↗</button></aside>
      <div class="v37-chat-panel v39-chat-panel"><div class="v37-chat-topline"><div><span class="v37-chat-status"></span><b>ASCENDING ASSISTANT</b></div><small>Session-only conversation</small></div><div class="v37-chat-messages v39-chat-messages" id="v37ChatMessages">${v37ChatWelcome()}${v37ChatMessages()}</div><form class="v37-chat-form v39-chat-form" id="v37ChatForm"><input id="v37ChatInput" type="text" maxlength="1600" placeholder="Ask ASCEND anything…" aria-label="Message ASCEND assistant" autocomplete="off"><button class="btn primary" type="submit">Send ↗</button></form><div class="v39-chat-footnote">Do not share passwords, private account details or information you would not want to send to an online service.</div></div>
    </section>
  </div>`;
}

function v39GuideVisual(guide){
  const tone=v34CategoryTone(guide.category);
  const images=V39_GUIDE_IMAGES[tone]||V39_GUIDE_IMAGES.growth;
  const lead=images[0],second=images[1],third=images[2];
  return `<section class="v39-guide-visual" aria-label="Visual introduction to ${esc(guide.title)}"><div class="v39-guide-visual-copy"><span class="eyebrow">A VISUAL GUIDE · ${esc(guide.category).toUpperCase()}</span><h2>Explore the topic, <em>step by step.</em></h2><p>${esc(guide.summary)} Use the chapters to move through the tutorial at your own pace.</p><div class="v39-visual-tags"><span>12 chapters</span><span>Practical steps</span><span>Saved progress</span></div></div><div class="v39-guide-photo-grid"><figure class="v39-guide-photo-main"><img src="${lead[1]}" alt="${esc(lead[0])}" loading="lazy"><figcaption>${esc(lead[0])}</figcaption></figure><figure><img src="${second[1]}" alt="${esc(second[0])}" loading="lazy"><figcaption>${esc(second[0])}</figcaption></figure><figure><img src="${third[1]}" alt="${esc(third[0])}" loading="lazy"><figcaption>${esc(third[0])}</figcaption></figure></div></section>`;
}

// Make the assistant a first-class destination rather than a hidden section at the foot of Face & Skin.
ALL_PAGES.push('assistant');
RENDERERS.assistant=v39AssistantPage;
RENDERERS.settings=v39SettingsPage;
const v39BaseGuideRenderer=RENDERERS.guideDetail;
RENDERERS.guideDetail=function(){
  let html=v39BaseGuideRenderer();
  const guide=window.ASCEND_GUIDES.find(g=>g.id===state.activeGuideId);
  if(guide){
    html=html.replace(/(<header class="v34-guide-hero"[\s\S]*?<\/header>)/,`$1${v39GuideVisual(guide)}`);
    html=html.replace('class="page-view v3-page v34-page v34-detail-page v36-single-chapter"','class="page-view v3-page v34-page v34-detail-page v36-single-chapter v39-guide-page"');
    if(!html.includes('v39-guide-page'))html=html.replace('v36-single-chapter','v36-single-chapter v39-guide-page');
  }
  return html;
};

// Give Face & Skin a clear assistant entry point and preserve its existing guides/products.
const v39BaseFaceRenderer=RENDERERS.facecare;
RENDERERS.facecare=function(){
  let html=v39BaseFaceRenderer();
  html=html.replace('<a class="btn primary" href="#v37-chat">Ask Face & Skin Chat ↓</a>','<button class="btn primary" type="button" data-page="assistant">Ask ASCEND ↗</button>');
  html=html.replace('</header>\n\n    <section class="v37-section-block" id="v37-guides">',`</header>\n    <section class="v39-face-assistant-callout"><div><span class="eyebrow">NEED A PERSONAL ANSWER?</span><h2>Ask the Ascending assistant.</h2><p>Ask a question, get a clearer explanation and find relevant guides or products.</p></div><button class="btn primary" type="button" data-page="assistant">Open assistant ↗</button></section>\n    <section class="v37-section-block" id="v37-guides">`);
  return html;
};

// Keep the home screen focused, but make the assistant easy to discover from the first visit.
const v39BaseHomeRenderer=RENDERERS.home;
RENDERERS.home=function(){
  let html=v39BaseHomeRenderer();
  const card=`<section class="v39-home-assistant"><div class="v39-home-assistant-symbol">✦</div><div><span class="eyebrow">YOUR HELPER IS HERE</span><h2>Have a question? Ask ASCEND.</h2><p>Explore a topic, find a guide, compare products or ask for an explanation.</p></div><button class="btn primary" type="button" data-page="assistant">Open assistant ↗</button></section>`;
  const last=html.lastIndexOf('</div>');
  return last>=0?html.slice(0,last)+card+html.slice(last):html+card;
};

// A compact navigation item makes the assistant visible on desktop and mobile.
const v39BaseRenderNav=renderNav;
renderNav=function(){
  v39BaseRenderNav();
  const side=$('#sideNav');
  if(side&&!side.querySelector('[data-v39-nav-assistant]')){
    const section=document.createElement('section');section.className='nav-group v39-nav-assistant';section.innerHTML=`<div class="nav-label">ASK</div>${navButton('assistant','Ask ASCEND','✦')}`;
    side.insertBefore(section,side.firstChild);
    const item=section.querySelector('[data-page="assistant"]');if(item)item.dataset.v39NavAssistant='true';
  }
  const mobile=$('#mobileNav');
  if(mobile){
    mobile.innerHTML=[['home','Home','⌂'],['guides','Guides','☷'],['assistant','Ask','✦'],['facecare','Care','◉']].map(([id,label,icon])=>navButton(id,label,icon,true)).join('')+`<button class="nav-item v34-more-nav" type="button" data-v34-more><span class="nav-icon">＋</span><span>More</span></button>`;
  }
  const brand=$('.brand-name small');if(brand)brand.textContent='PERSONAL SPACE · 3.9';
  const footer=$('.app-footer span:first-child b');if(footer)footer.textContent='3.9';
  const title=document.querySelector('title');if(title)title.textContent='ASCEND 3.9 — Your personal space';
  const labels={assistant:'ASK ASCEND',settings:'PERSONALIZE',guideDetail:'YOUR GUIDE'};
  const current=$('#currentSection');if(current&&labels[activePage])current.textContent=labels[activePage];
};

// Theme selection: one click for a finished palette, or one exact custom accent.
function v39ChoosePalette(id){
  if(!V34_PALETTES.some(p=>p.id===id))return;
  state.appearance.palette=id;
  state.appearance.accentOverride=null;
  state.appearance.customColors=null;
  state.appearance.activeThemeId=null;
  v34ApplyPalette();v39ApplyAccent(v39DefaultAccent());save();renderPage();toast(`${V34_PALETTES.find(p=>p.id===id)?.name||'Theme'} theme applied.`);
}
function v39ApplyCustomAccent(){
  const hex=$('#v39AccentHex')?.value.trim()||$('#v39AccentPicker')?.value;
  if(!/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex||'')){toast('Enter a valid HEX color, such as #AABBCC.');$('#v39AccentHex')?.focus();return;}
  const color=v38Hex(hex);
  state.appearance.accentOverride=color;state.appearance.customColors=null;state.appearance.activeThemeId='custom-accent';
  v39ApplyAccent(color);save();renderPage();toast('Your custom color is now active.');
}
function v39ResetAccent(){state.appearance.accentOverride=null;state.appearance.customColors=null;state.appearance.activeThemeId=null;v39ApplyAccent(v39DefaultAccent());save();renderPage();toast('Selected theme color restored.');}

// The live accent applies at startup too, including when the user reloads a hosted page.
const v39BaseRenderPage=renderPage;
renderPage=function(){
  v39EnsureState();
  v39BaseRenderPage();
  if(activePage==='assistant'){
    if(typeof v38CheckApi==='function')v38CheckApi();
    const note=$('#v39AssistantModeNote');
    if(note)note.textContent=V38_API_STATUS==='online'?'Live AI is connected. Product research uses current web sources and citations.':'Guide Mode is active. Live AI and current product searches need the secure server connection.';
  }
  if(activePage==='settings'&&typeof v38CheckApi==='function')v38CheckApi();
};

// Improve product continuity: include products already shown when sending the next turn.
async function v39SubmitChat(){
  const input=$('#v37ChatInput');if(!input)return;
  const query=input.value.trim();if(!query)return;
  window.ASCEND_V37_CHAT=window.ASCEND_V37_CHAT||[];
  window.ASCEND_V37_CHAT.push({role:'user',text:query});input.value='';
  v38RenderChat();
  const history=window.ASCEND_V37_CHAT.slice(-14).filter(m=>m.mode!=='pending').map(m=>{
    let text=String(m.text||'').slice(0,1800);
    if(m.role==='assistant'&&Array.isArray(m.products)&&m.products.length){
      const shown=m.products.map(p=>p.name).filter(Boolean).slice(0,8);
      if(shown.length)text+=`\n[Products already shown in this conversation: ${shown.join('; ')}. Avoid repeating these unless the user specifically asks about them; search for fresh alternatives.]`;
    }
    return {role:m.role==='assistant'?'assistant':'user',text};
  });
  if(v38IsGreeting(query)||v38IsThanks(query)||v38IsFarewell(query)||/^(how are you|how r u|what's up|whats up)[?!. ]*$/i.test(query.trim())){
    const local=v38LocalReply(query,history);window.ASCEND_V37_CHAT.push({role:'assistant',text:local.text,mode:'guide'});v38RenderChat();return;
  }
  const productSearch=v38HasProductIntent(query,history);
  if(V38_API_STATUS==='checking')await v38CheckApi();
  if(V38_API_STATUS!=='online'){
    const local=v38LocalReply(query,history);window.ASCEND_V37_CHAT.push({role:'assistant',text:local.text,guide:local.guide||null,mode:'guide'});v38RenderChat();return;
  }
  const button=$('#v37ChatForm button[type="submit"]');if(button){button.disabled=true;button.textContent='Thinking…';}
  window.ASCEND_V37_CHAT.push({role:'assistant',text:productSearch?'Searching current product pages and checking sources…':'Thinking through your question…',mode:'pending'});v38RenderChat();
  try{
    const response=await fetch(v38ApiUrl('/api/chat'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:history,productSearch,country:'NO'})});
    const data=await response.json().catch(()=>({}));
    if(!response.ok)throw new Error(data.error||`The assistant returned ${response.status}.`);
    window.ASCEND_V37_CHAT[window.ASCEND_V37_CHAT.length-1]={role:'assistant',text:data.reply||'I could not produce a useful answer for that message.',products:Array.isArray(data.products)?data.products:[],sources:Array.isArray(data.sources)?data.sources:[],guide:data.guide||null,mode:'live'};
  }catch(error){
    window.ASCEND_V37_CHAT[window.ASCEND_V37_CHAT.length-1]={role:'assistant',text:`I couldn't reach the live assistant just now. ${error.message||'Please try again later.'} You can retry in a moment or continue with the reviewed guide library.`,mode:'guide'};
  }finally{
    if(button){button.disabled=false;button.textContent='Send ↗';}
    v38RenderChat();
  }
}
v38SubmitChat=v39SubmitChat;
v37SubmitChat=v39SubmitChat;

// Global interactions are delegated because most of these controls are rendered dynamically.
document.addEventListener('click',event=>{
  const palette=event.target.closest('[data-v39-palette]');if(palette){v39ChoosePalette(palette.dataset.v39Palette);return;}
  if(event.target.closest('[data-v39-apply-accent]')){v39ApplyCustomAccent();return;}
  if(event.target.closest('[data-v39-reset-accent]')){v39ResetAccent();return;}
  const prompt=event.target.closest('[data-v39-suggestion]');if(prompt){const input=$('#v37ChatInput');if(input){input.value=prompt.dataset.v39Suggestion;input.focus();}return;}
});
document.addEventListener('input',event=>{
  if(event.target.id==='v39AccentPicker'){
    const color=v38Hex(event.target.value);const hex=$('#v39AccentHex');if(hex)hex.value=color;v39ApplyAccent(color);
  }
  if(event.target.id==='v39AccentHex'){
    const value=event.target.value.trim();if(/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)){const color=v38Hex(value);const picker=$('#v39AccentPicker');if(picker)picker.value=color;v39ApplyAccent(color);}
  }
  if(event.target.id==='v39TextScale'){
    state.preferences.textScale=Math.max(90,Math.min(125,Number(event.target.value)||110));v38ApplyTextScale();const out=$('#v39TextScaleValue');if(out)out.value=`${state.preferences.textScale}%`;save();
  }
});
document.addEventListener('change',event=>{
  if(event.target.id==='v39AccentPicker'||event.target.id==='v39AccentHex'){
    const value=$('#v39AccentHex')?.value.trim()||$('#v39AccentPicker')?.value;
    if(/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value||'')){
      state.appearance.accentOverride=v38Hex(value);state.appearance.customColors=null;state.appearance.activeThemeId='custom-accent';save();
      const note=$('.v39-color-picker-label small');if(note)note.textContent='Your custom accent is saved on this device.';
    }
  }
});

// Wider, more visual guide reader and better text clarity.
const v39Description=document.querySelector('meta[name="description"]');if(v39Description)v39Description.content='ASCEND 3.9 — a visual personal workspace for guides, routines, wellbeing and useful answers.';
v34ApplyPalette();
if(state.appearance.accentOverride)v39ApplyAccent(state.appearance.accentOverride);else v39ApplyAccent(v39DefaultAccent());
renderNav();renderPage();save();
