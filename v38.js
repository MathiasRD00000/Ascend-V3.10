/* ASCEND 3.8 — custom workspace themes, stronger readability and a conversational assistant bridge. */
'use strict';

function v38EnsureState(){
  state.version='3.8';
  state.appearance={palette:'ember',...(state.appearance||{})};
  state.appearance.savedThemes=Array.isArray(state.appearance.savedThemes)?state.appearance.savedThemes:[];
  state.appearance.customColors=state.appearance.customColors&&typeof state.appearance.customColors==='object'?state.appearance.customColors:null;
  state.appearance.activeThemeId=state.appearance.activeThemeId||null;
  state.preferences={...(state.preferences||{}),textScale:Number(state.preferences?.textScale)||110};
  state.preferences.textScale=Math.max(90,Math.min(125,state.preferences.textScale));
}
v38EnsureState();

const v38BaseSave=save;
save=function(){
  state.version='3.8';
  const result=v38BaseSave();
  state.version='3.8';
  if(result){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch(error){console.warn('ASCEND could not persist the V3.8 version marker.',error);}}
  return result;
};

const V38_COLOR_FIELDS=[
  ['accent','Primary accent','The main color used for actions and highlights.'],
  ['bg','Workspace background','The main page background.'],
  ['surface','Card surface','The base color for cards and panels.'],
  ['surface2','Secondary surface','Inputs, soft panels and secondary cards.'],
  ['sidebar','Navigation surface','The sidebar and navigation background.'],
  ['text','Main text','Headings and important body text.'],
  ['muted','Secondary text','Descriptions and supporting information.']
];
let V38_DRAFT=null;
let V38_API_STATUS='checking';
let V38_API_MESSAGE='Checking live assistant connection…';
let V38_API_CHECKED=false;
let V38_API_PROMISE=null;

function v38Hex(value,fallback='#777777'){
  if(typeof value!=='string')return fallback;
  let v=value.trim();
  if(/^#[0-9a-f]{3}$/i.test(v))v='#'+v.slice(1).split('').map(c=>c+c).join('');
  return /^#[0-9a-f]{6}$/i.test(v)?v.toLowerCase():fallback;
}
function v38Rgb(hex){const h=v38Hex(hex);return [1,3,5].map(i=>parseInt(h.slice(i,i+2),16));}
function v38ComputedHex(variable,fallback){
  const raw=getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  const rgb=raw.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if(rgb)return '#'+rgb.slice(1,4).map(n=>Number(n).toString(16).padStart(2,'0')).join('');
  if(/^#[0-9a-f]{3,8}$/i.test(raw))return v38Hex(raw,fallback);
  return fallback;
}
function v38CurrentColors(){
  const saved=state.appearance?.customColors;
  if(saved)return Object.fromEntries(V38_COLOR_FIELDS.map(([id])=>[id,v38Hex(saved[id],id==='accent'?'#d99870':'#202020')]));
  const dark=state.preferences?.theme!=='light';
  const fallbacks=dark?{accent:'#d99870',bg:'#121310',surface:'#1b1c18',surface2:'#22231e',sidebar:'#171813',text:'#f2eee6',muted:'#b7b1a6'}:{accent:'#b97550',bg:'#f4f1eb',surface:'#fffdf8',surface2:'#f8f5ef',sidebar:'#ebe6dc',text:'#282720',muted:'#706e64'};
  return Object.fromEntries(V38_COLOR_FIELDS.map(([id])=>[id,v38ComputedHex('--'+(id==='surface2'?'surface-2':id),fallbacks[id])]));
}
function v38Luminance(hex){
  const c=v38Rgb(hex).map(v=>v/255).map(v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4));
  return .2126*c[0]+.7152*c[1]+.0722*c[2];
}
function v38Contrast(a,b){const x=v38Luminance(a),y=v38Luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
function v38ContrastSummary(colors){
  const pairs=[['main text · page',colors.text,colors.bg],['main text · cards',colors.text,colors.surface],['main text · navigation',colors.text,colors.sidebar],['main text · panels',colors.text,colors.surface2],['secondary text · page',colors.muted,colors.bg],['secondary text · cards',colors.muted,colors.surface]];
  return pairs.map(([label,fg,bg])=>({label,ratio:v38Contrast(fg,bg)}));
}
function v38BestInk(color){return v38Contrast(color,'#111111')>=v38Contrast(color,'#ffffff')?'#111111':'#ffffff';}
function v38ApplyColors(colors){
  if(!colors)return;
  const root=document.documentElement, c=Object.fromEntries(V38_COLOR_FIELDS.map(([id])=>[id,v38Hex(colors[id],v38CurrentColors()[id])]));
  root.setAttribute('data-v38-custom-theme','true');
  root.style.setProperty('--bg',c.bg);
  root.style.setProperty('--surface',c.surface);
  root.style.setProperty('--surface-2',c.surface2);
  root.style.setProperty('--surface-3',`color-mix(in srgb, ${c.surface} 82%, ${c.accent} 18%)`);
  root.style.setProperty('--sidebar',c.sidebar);
  root.style.setProperty('--text',c.text);
  root.style.setProperty('--muted',c.muted);
  root.style.setProperty('--muted-2',`color-mix(in srgb, ${c.muted} 82%, ${c.bg} 18%)`);
  root.style.setProperty('--accent',c.accent);
  root.style.setProperty('--accent-strong',c.accent);
  root.style.setProperty('--accent-ink',v38BestInk(c.accent));
  root.style.setProperty('--line',`color-mix(in srgb, ${c.text} 18%, transparent)`);
  root.style.setProperty('--topbar',`color-mix(in srgb, ${c.bg} 90%, transparent)`);
  const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=c.bg;
}
function v38ApplyCustomTheme(){
  const custom=state.appearance?.customColors;
  if(custom)v38ApplyColors(custom);
  else {
    const root=document.documentElement;root.removeAttribute('data-v38-custom-theme');
    ['--bg','--surface','--surface-2','--surface-3','--sidebar','--text','--muted','--muted-2','--accent','--accent-strong','--accent-ink','--line','--topbar'].forEach(name=>root.style.removeProperty(name));
  }
  v38ApplyTextScale();
}
function v38ApplyTextScale(){
  const scale=Math.max(90,Math.min(125,Number(state.preferences?.textScale)||110));
  document.documentElement.style.setProperty('--v38-text-scale',String(scale/100));
}
const v38BasePaletteApply=v34ApplyPalette;
v34ApplyPalette=function(){v38EnsureState();v38BasePaletteApply();v38ApplyCustomTheme();};

function v38ColorField([id,label,description],colors){
  const value=v38Hex(colors[id]);
  return `<label class="v38-color-field"><span><b>${label}</b><small>${description}</small></span><span class="v38-color-controls"><input type="color" data-v38-color="${id}" value="${value}" aria-label="${label} color"><input type="text" data-v38-hex="${id}" value="${value}" maxlength="7" spellcheck="false" aria-label="${label} HEX code"></span></label>`;
}
function v38SavedThemeMarkup(){
  const themes=state.appearance.savedThemes||[];
  if(!themes.length)return `<div class="v38-empty-themes">Your saved themes will appear here. Create one from the color controls above.</div>`;
  return `<div class="v38-saved-theme-grid">${themes.map(theme=>`<article class="v38-saved-theme ${state.appearance.activeThemeId===theme.id?'is-active':''}"><div class="v38-saved-swatches">${['accent','bg','surface','sidebar'].map(key=>`<i style="--swatch:${v38Hex(theme.colors?.[key],'#777777')}"></i>`).join('')}</div><b>${esc(theme.name||'Custom theme')}</b><small>${state.appearance.activeThemeId===theme.id?'Currently active':'Saved on this device'}</small><div class="v38-saved-actions"><button type="button" class="btn secondary small" data-v38-load-theme="${esc(theme.id)}">Use theme</button><button type="button" class="btn secondary small" data-v38-delete-theme="${esc(theme.id)}" aria-label="Delete ${esc(theme.name||'theme')}">Delete</button></div><div class="v38-rename-row"><input type="text" maxlength="28" value="${esc(theme.name||'Custom theme')}" data-v38-rename-input="${esc(theme.id)}" aria-label="New theme name"><button type="button" class="text-link" data-v38-rename-theme="${esc(theme.id)}">Rename</button></div></article>`).join('')}</div>`;
}
function v38ThemeBuilder(){
  const colors=V38_DRAFT||v38CurrentColors();
  const checks=v38ContrastSummary(colors),minimum=Math.min(...checks.map(x=>x.ratio));
  const status=minimum>=4.5?`<span class="v38-contrast-good">✓ Text contrast looks good (${minimum.toFixed(1)}:1 minimum).</span>`:`<span class="v38-contrast-warning">⚠ Some text contrast is too low (${minimum.toFixed(1)}:1 minimum). Change your main text or background colors before saving.</span>`;
  return `<section class="v38-theme-builder panel"><div class="v38-theme-builder-head"><div><span class="eyebrow">MAKE IT YOURS · V3.8</span><h2>Build your own theme</h2><p>Change the colors across the entire workspace. Your preview updates as you edit.</p></div><span class="v38-custom-mark">◈</span></div>
    <div class="v38-builder-layout"><div class="v38-color-list">${V38_COLOR_FIELDS.map(field=>v38ColorField(field,colors)).join('')}</div>
      <div class="v38-preview-column"><div class="v38-live-preview" id="v38LivePreview"><div class="v38-preview-nav"><span></span><span></span><span></span></div><div class="v38-preview-content"><small>LIVE PREVIEW</small><b>Your space,<br>your colors.</b><p>Guides, routines and ideas in one place.</p><div class="v38-preview-action">Primary action</div><div class="v38-preview-mini"><i></i><i></i><i></i></div></div></div><div class="v38-contrast-check" id="v38ContrastStatus" aria-live="polite">${status}</div><div class="v38-contrast-details">${checks.map(x=>`<span>${esc(x.label)} <b>${x.ratio.toFixed(1)}:1</b></span>`).join('')}</div></div></div>
    <div class="v38-theme-save-row"><label for="v38ThemeName">Theme name</label><div><input id="v38ThemeName" type="text" maxlength="28" placeholder="e.g. Ocean dusk"><button type="button" class="btn primary" data-v38-save-theme>Save custom theme</button></div></div>
    <div class="v38-saved-section"><div class="v38-subhead"><div><b>Your saved themes</b><small>Stored locally in this browser.</small></div><button class="text-link" type="button" data-v38-reset-appearance>Restore V3.4 default</button></div>${v38SavedThemeMarkup()}</div>
    <div class="v38-readability-row"><div><b>Text size</b><small>Adjust reading size throughout the workspace.</small></div><label><input id="v38TextScale" type="range" min="90" max="125" step="5" value="${state.preferences.textScale}" data-v38-text-scale><output id="v38TextScaleValue">${state.preferences.textScale}%</output></label></div>
  </section>`;
}
const v38BaseSettings=RENDERERS.settings;
RENDERERS.settings=function(){
  let html=v38BaseSettings();
  html=html.replace('<section class="v34-appearance-panel">',`${v38ThemeBuilder()}<section class="v34-appearance-panel">`);
  html=html.replace('About ASCEND 3.4','About ASCEND 3.8').replace('ASCEND 3.3','ASCEND 3.8').replace('No account, no analytics, no AI features and no server. Editorial photographs load from Unsplash when you are online.','Your saved workspace data stays in this browser. Live chat and current product research activate only when the secure server connection is configured. No API key is stored in these public files.');
  html=html.replace('<div class="settings-grid">',`<section class="v38-service-note"><b>Live assistant & product research</b><p id="v38SettingsApiStatus">Checking whether a secure AI service is connected…</p><small>For live conversations and current product discovery, deploy the included server functions and add your API key as a private hosting environment variable. GitHub Pages alone cannot run server functions.</small></section><div class="settings-grid">`);
  return html;
};

function v38UpdatePreview(){
  const colors=V38_DRAFT||v38CurrentColors();
  const preview=$('#v38LivePreview');
  if(preview){
    preview.style.setProperty('--preview-bg',colors.bg);preview.style.setProperty('--preview-surface',colors.surface);preview.style.setProperty('--preview-surface2',colors.surface2);preview.style.setProperty('--preview-sidebar',colors.sidebar);preview.style.setProperty('--preview-text',colors.text);preview.style.setProperty('--preview-muted',colors.muted);preview.style.setProperty('--preview-accent',colors.accent);preview.style.setProperty('--preview-ink',v38BestInk(colors.accent));
  }
  const checks=v38ContrastSummary(colors),minimum=Math.min(...checks.map(x=>x.ratio));
  const status=$('#v38ContrastStatus');
  if(status)status.innerHTML=minimum>=4.5?`<span class="v38-contrast-good">✓ Text contrast looks good (${minimum.toFixed(1)}:1 minimum).</span>`:`<span class="v38-contrast-warning">⚠ Some text contrast is too low (${minimum.toFixed(1)}:1 minimum). Change your main text or background colors before saving.</span>`;
  const details=$('.v38-contrast-details');if(details)details.innerHTML=checks.map(x=>`<span>${esc(x.label)} <b>${x.ratio.toFixed(1)}:1</b></span>`).join('');
  const saveButton=$('[data-v38-save-theme]');if(saveButton)saveButton.disabled=minimum<4.5;
}
function v38PreviewDraft(){if(!V38_DRAFT)V38_DRAFT={...v38CurrentColors()};v38ApplyColors(V38_DRAFT);v38UpdatePreview();}
function v38SaveTheme(){
  const name=$('#v38ThemeName')?.value.trim();
  if(!name){toast('Give your theme a name first.');$('#v38ThemeName')?.focus();return;}
  const colors=V38_DRAFT||v38CurrentColors();
  const checks=v38ContrastSummary(colors),minimum=Math.min(...checks.map(x=>x.ratio));
  if(minimum<4.5){toast('Improve text contrast before saving this theme.');return;}
  const id=`theme-${Date.now()}`;
  const theme={id,name:name.slice(0,28),colors:Object.fromEntries(V38_COLOR_FIELDS.map(([key])=>[key,v38Hex(colors[key])]))};
  state.appearance.savedThemes=[...(state.appearance.savedThemes||[]),theme].slice(-12);
  state.appearance.activeThemeId=id;state.appearance.customColors={...theme.colors};
  save();V38_DRAFT=null;v38ApplyCustomTheme();renderPage();toast(`“${theme.name}” saved and applied.`);
}
function v38LoadTheme(id){
  const theme=(state.appearance.savedThemes||[]).find(item=>item.id===id);if(!theme)return;
  state.appearance.activeThemeId=id;state.appearance.customColors={...theme.colors};
  save();V38_DRAFT=null;v38ApplyCustomTheme();renderPage();toast(`${theme.name} theme applied.`);
}
function v38ResetAppearance(){
  state.appearance.palette='ember';state.appearance.customColors=null;state.appearance.activeThemeId=null;
  state.preferences.textScale=110;V38_DRAFT=null;
  V38_COLOR_FIELDS.forEach(([id])=>document.documentElement.style.removeProperty('--'+(id==='surface2'?'surface-2':id)));
  document.documentElement.dataset.palette='ember';v34ApplyPalette();save();renderPage();toast('V3.4 default appearance restored.');
}
function v38DeleteTheme(id){
  state.appearance.savedThemes=(state.appearance.savedThemes||[]).filter(item=>item.id!==id);
  if(state.appearance.activeThemeId===id){state.appearance.customColors=null;state.appearance.activeThemeId=null;v34ApplyPalette();}
  save();renderPage();toast('Saved theme deleted.');
}
function v38RenameTheme(id){
  const input=$(`[data-v38-rename-input="${CSS.escape(id)}"]`),name=input?.value.trim();
  if(!name){toast('Enter a theme name first.');input?.focus();return;}
  const theme=(state.appearance.savedThemes||[]).find(item=>item.id===id);if(!theme)return;
  theme.name=name.slice(0,28);save();renderPage();toast('Theme renamed.');
}

// V3.4's built-in theme buttons remain available alongside custom themes.
document.addEventListener('click',event=>{
  const saveButton=event.target.closest('[data-v38-save-theme]');if(saveButton){v38SaveTheme();return;}
  const reset=event.target.closest('[data-v38-reset-appearance]');if(reset){v38ResetAppearance();return;}
  const load=event.target.closest('[data-v38-load-theme]');if(load){v38LoadTheme(load.dataset.v38LoadTheme);return;}
  const del=event.target.closest('[data-v38-delete-theme]');if(del){v38DeleteTheme(del.dataset.v38DeleteTheme);return;}
  const rename=event.target.closest('[data-v38-rename-theme]');if(rename){v38RenameTheme(rename.dataset.v38RenameTheme);return;}
  const preset=event.target.closest('[data-v34-theme]');
  if(preset){state.appearance.customColors=null;state.appearance.activeThemeId=null;V38_DRAFT=null;v34ApplyPalette();save();renderPage();return;}
});
document.addEventListener('input',event=>{
  const color=event.target.closest('[data-v38-color]');
  if(color){const id=color.dataset.v38Color;v38PreviewDraft();V38_DRAFT[id]=v38Hex(color.value);const hex=$(`[data-v38-hex="${id}"]`);if(hex)hex.value=V38_DRAFT[id];v38ApplyColors(V38_DRAFT);v38UpdatePreview();return;}
  const hex=event.target.closest('[data-v38-hex]');
  if(hex){const id=hex.dataset.v38Hex;if(/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex.value.trim())){v38PreviewDraft();V38_DRAFT[id]=v38Hex(hex.value);const picker=$(`[data-v38-color="${id}"]`);if(picker)picker.value=V38_DRAFT[id];v38ApplyColors(V38_DRAFT);v38UpdatePreview();}return;}
  const scale=event.target.closest('[data-v38-text-scale]');
  if(scale){state.preferences.textScale=Number(scale.value);v38ApplyTextScale();const out=$('#v38TextScaleValue');if(out)out.value=`${scale.value}%`;save();}
});
document.addEventListener('change',event=>{
  const hex=event.target.closest('[data-v38-hex]');if(hex&&!/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex.value.trim())){toast('Enter a valid HEX color such as #AABBCC.');hex.value=V38_DRAFT?.[hex.dataset.v38Hex]||v38CurrentColors()[hex.dataset.v38Hex];}
});

function v38ApiUrl(path){
  const meta=document.querySelector('meta[name="ascend-api-base"]');
  const base=(meta?.content||'').trim().replace(/\/$/,'');
  return `${base}${path}`;
}
function v38SetApiStatus(status,message){
  V38_API_STATUS=status;V38_API_MESSAGE=message;
  const label=$('#v38AssistantStatus');if(label)label.textContent=message;
  const setting=$('#v38SettingsApiStatus');if(setting)setting.textContent=message;
  const led=$('.v37-chat-status');if(led){led.classList.toggle('is-live',status==='online');led.classList.toggle('is-offline',status==='offline');}
}
function v38CheckApi(){
  if(V38_API_PROMISE)return V38_API_PROMISE;V38_API_CHECKED=true;
  V38_API_PROMISE=(async()=>{
    try{
      const response=await fetch(v38ApiUrl('/api/health'),{method:'GET',cache:'no-store'});
      if(!response.ok)throw new Error('API route unavailable');
      const data=await response.json();
      if(data.aiEnabled)v38SetApiStatus('online','LIVE AI · secure service configured');
      else v38SetApiStatus('offline','GUIDE MODE · Add the private AI key to activate live chat');
    }catch(error){v38SetApiStatus('offline','GUIDE MODE · Live AI is not connected on this hosting setup');}
  })();
  return V38_API_PROMISE;
}
function v38IsGreeting(text){
  const t=text.toLowerCase().trim().replace(/[!.?,]+$/,'');
  return /^(hi|hello|hey|yo|hiya|sup|good morning|good afternoon|good evening|howdy|heya)$/.test(t);
}
function v38IsThanks(text){return /^(thanks|thank you|ty|thx|cheers)( so much)?[!. ]*$/i.test(text.trim());}
function v38IsFarewell(text){return /^(bye|goodbye|see you|cya|gotta go|talk later)[!. ]*$/i.test(text.trim());}
function v38HasProductIntent(text,history){
  const t=text.toLowerCase();
  const direct=/\b(find|search|recommend|suggest|show me|best|alternatives?|cheaper|similar|compare|which product|product for|products for|where can i buy)\b/.test(t)||/\b(cleanser|moisturi[sz]er|sunscreen|spf|serum|skincare product|face wash|toner|lip balm|shampoo|conditioner)\b/.test(t);
  const hasRecentProduct=(history||[]).slice(-8).some(m=>m.role==='user'&&/\b(product|cleanser|moisturi[sz]er|sunscreen|spf|serum|shampoo|conditioner|buy|recommend|find me)\b/i.test(m.text||''));
  return direct||(/\b(cheaper|another one|different one|more options|alternatives?|similar)\b/.test(t)&&hasRecentProduct);
}
function v38LocalReply(query,history){
  if(v38IsGreeting(query))return {text:'Hey! 👋 What would you like to work on today? I can help you find a guide, understand a skincare topic or explore the tools in Ascending.',mode:'guide'};
  if(v38IsThanks(query))return {text:'You’re welcome! Glad that helped. What else are you curious about?',mode:'guide'};
  if(v38IsFarewell(query))return {text:'See you later. Take care!',mode:'guide'};
  if(/^(how are you|how r u|what's up|whats up)[?!. ]*$/i.test(query.trim()))return {text:'Doing well, thanks for asking. What are you working on today?',mode:'guide'};
  if(v38HasProductIntent(query,history))return {text:'Live product discovery is not connected on this version yet, so I cannot honestly claim to have searched current stores or found fresh products. The live search activates when this site is deployed with the secure `/api/chat` service. I can still point you to a reviewed Ascending guide while you are in guide mode.',mode:'guide'};
  const reply=v37FindChatReply(query);
  return {text:reply.text,guide:reply.guide||null,mode:'guide'};
}
function v38RenderProducts(products){
  if(!Array.isArray(products)||!products.length)return '';
  return `<div class="v38-live-products"><b>PRODUCTS FOUND IN LIVE SEARCH</b><div class="v38-live-product-grid">${products.map(p=>{
    const url=typeof p.url==='string'&&/^https:\/\//i.test(p.url)?p.url:'#';
    const image=typeof p.image_url==='string'&&/^https:\/\//i.test(p.image_url)?`<img src="${esc(p.image_url)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:`<span class="v38-product-fallback" aria-hidden="true">✧</span>`;
    return `<article class="v38-live-product">${image}<div class="v38-live-product-copy"><small>${esc(p.category||'Product')}</small><b>${esc(p.name||'Product option')}</b><p>${esc(p.summary||'See the cited product page for current details.')}</p><span>${esc(p.reason||'Compare the details with your needs.')}</span>${p.price?`<em>${esc(p.price)}</em>`:''}<a href="${url}" target="_blank" rel="noopener noreferrer">View cited product page ↗</a></div></article>`;
  }).join('')}</div></div>`;
}
function v38RenderCitations(sources){
  if(!Array.isArray(sources)||!sources.length)return '';
  return `<div class="v38-chat-sources"><b>Sources</b>${sources.slice(0,6).map(source=>`<a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.title||new URL(source.url).hostname)} ↗</a>`).join('')}</div>`;
}
v37ChatWelcome=function(){return `<div class="v37-chat-message assistant"><span class="v37-chat-avatar">A</span><div><small>ASCENDING HELPER</small><p>Hey! What can I help you with today? You can talk normally, ask a follow-up or look for a guide.</p></div></div>`;};
v37ChatMessages=function(){
  return (window.ASCEND_V37_CHAT||[]).map(m=>{
    if(m.role==='user')return `<div class="v37-chat-message user"><div><small>YOU</small><p>${esc(m.text)}</p></div></div>`;
    const guide=m.guide?`<button class="v37-inline-guide" data-v3-open-guide="${esc(m.guide)}">Open ${esc(window.ASCEND_GUIDES.find(g=>g.id===m.guide)?.title||'related guide')} ↗</button>`:'';
    return `<div class="v37-chat-message assistant"><span class="v37-chat-avatar">A</span><div><small>${m.mode==='live'?'LIVE ASCENDING AI':m.mode==='guide'?'ASCENDING GUIDE HELPER':'ASCENDING HELPER'}</small><p>${esc(m.text||'')}</p>${guide}${v38RenderProducts(m.products)}${v38RenderCitations(m.sources)}</div></div>`;
  }).join('');
};
async function v38SubmitChat(){
  const input=$('#v37ChatInput');if(!input)return;
  const query=input.value.trim();if(!query)return;
  window.ASCEND_V37_CHAT=window.ASCEND_V37_CHAT||[];
  window.ASCEND_V37_CHAT.push({role:'user',text:query});input.value='';
  const messages=$('#v37ChatMessages');if(messages){messages.innerHTML=v37ChatWelcome()+v37ChatMessages();messages.scrollTop=messages.scrollHeight;}
  const history=window.ASCEND_V37_CHAT.slice(-12).map(m=>({role:m.role==='assistant'?'assistant':'user',text:String(m.text||'').slice(0,1800)}));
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
    const last=window.ASCEND_V37_CHAT[window.ASCEND_V37_CHAT.length-1];
    window.ASCEND_V37_CHAT[window.ASCEND_V37_CHAT.length-1]={role:'assistant',text:data.reply||'I could not produce a useful answer for that message.',products:Array.isArray(data.products)?data.products:[],sources:Array.isArray(data.sources)?data.sources:[],guide:data.guide||null,mode:'live'};
  }catch(error){
    window.ASCEND_V37_CHAT[window.ASCEND_V37_CHAT.length-1]={role:'assistant',text:`I couldn't reach the live assistant just now. ${error.message||'Please try again later.'} You can retry in a moment or continue with the reviewed guide library.`,mode:'guide'};
  }finally{
    if(button){button.disabled=false;button.textContent='Send ↗';}
    v38RenderChat();
  }
}
function v38RenderChat(){const messages=$('#v37ChatMessages');if(messages){messages.innerHTML=v37ChatWelcome()+v37ChatMessages();messages.scrollTop=messages.scrollHeight;}}
v37SubmitChat=v38SubmitChat;
RENDERERS.facecare=function(){
  let html=v37FaceCarePage();
  html=html.replace('Ask a topic and get a helpful route into the reviewed guide library.','Talk normally, ask follow-up questions and request product research when live search is connected.');
  html=html.replace('This version uses a curated topic library, not a live AI model. Replies are not generated by an AI service.','Live conversations are generated through a secure server connection when configured. Without it, the helper stays in clearly labelled guide mode.');
  html=html.replace('<small>Replies are not saved</small>','<small id="v38AssistantStatus">Checking live connection…</small>');
  html=html.replace('</form></div></section>','</form><p class="v38-chat-privacy">When live mode is connected, your messages are sent to OpenAI through the site server to generate a reply. ASCENDING does not save chat history to your local workspace.</p></div></section>');
  html=html.replace('Ask about a topic…','Say hi, ask a question or find a product…');
  return html;
};

const v38BaseRenderPage=renderPage;
renderPage=function(){
  v38BaseRenderPage();
  if(!V38_API_CHECKED&&(activePage==='facecare'||activePage==='settings'))v38CheckApi();
  if(activePage==='facecare'){v38CheckApi();}
  if(activePage==='settings'){
    const status=$('#v38SettingsApiStatus');if(status)status.textContent=V38_API_MESSAGE;
    v38UpdatePreview();
  }
};

// Local product cards from V3.7 remain visible as researched examples, but new requests are not pinned to them.
const v38BaseRenderNav=renderNav;
renderNav=function(){
  v38BaseRenderNav();
  const brand=$('.brand-name small');if(brand)brand.textContent='PERSONAL SPACE · 3.8';
  const footer=$('.app-footer span:first-child b');if(footer)footer.textContent='3.8';
  const title=document.querySelector('title');if(title)title.textContent='ASCEND 3.8 — Your personal space';
};

// A session-only chat remains private to this browser tab; nothing is written to ASCEND's local data.
if(!Array.isArray(window.ASCEND_V37_CHAT))window.ASCEND_V37_CHAT=[];
V38_DRAFT=null;
v34ApplyPalette();
v38ApplyTextScale();
renderNav();
renderPage();
