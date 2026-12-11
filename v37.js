/* ASCEND 3.7 — richer Face & Skin hub, researched product examples and a transparent guide chat. */
'use strict';

state.version = '3.7';
const v37PreviousSave = save;
save = function(){ state.version = '3.7'; return v37PreviousSave(); };

const V37_PRODUCTS = [
  {
    id:'cerave-cleanser', name:'CeraVe Hydrating Cleanser', size:'236 ml', type:'Gentle cleanser',
    image:'https://www.boots.no/media/wysiwyg/Cerave-produkt-rens2.jpg',
    imageAlt:'CeraVe Hydrating Cleanser pump bottle',
    summary:'A fragrance-free, non-foaming cleanser for normal-to-dry skin. The Norwegian retailer listing describes ceramides and hyaluronic acid.',
    fit:'A possible starting option when skin feels normal-to-dry or tight after washing. It is not automatically the right cleanser for every skin type.',
    url:'https://www.boots.no/cerave-hydrating-cleanser-236-ml-979163', retailer:'Boots Apotek',
    source:'https://www.cerave.no/alle-produkter/hydrating-cleanser'
  },
  {
    id:'cerave-foaming-cleanser', name:'CeraVe Foaming Cleanser', size:'236 ml', type:'Cleanser · normal-to-oily skin',
    image:'https://www.boots.no/media/wysiwyg/Cerave-produkt-rens4.jpg',
    imageAlt:'CeraVe Foaming Cleanser pump bottle',
    summary:'A fragrance-free foaming cleanser listed for normal-to-oily skin. The Norwegian retailer describes ceramides, niacinamide and hyaluronic acid.',
    fit:'A possible alternative if a cream cleanser feels too rich. Choose this OR the Hydrating Cleanser based on comfort; there is no need to use both.',
    url:'https://www.boots.no/cerave-foaming-cleanser-236-ml-882116', retailer:'Boots Apotek',
    source:'https://www.cerave.no/alle-produkter/foaming-cleanser'
  },
  {
    id:'cerave-lotion', name:'CeraVe Moisturising Lotion', size:'236 ml', type:'Moisturizer',
    image:'https://www.boots.no/media/catalog/product/cache/94226ff1e48b18685f780ae4d9462c95/3/3/3337875597210_1.jpg',
    imageAlt:'CeraVe Moisturising Lotion pump bottle',
    summary:'A fragrance-free lotion for dry to very dry skin. The product listing describes a non-comedogenic formula with ceramides and hyaluronic acid.',
    fit:'A possible option when skin needs more moisture. Choose a lighter texture if this one feels too rich for you.',
    url:'https://www.boots.no/cerave-moisturising-lotion-236-ml-887863', retailer:'Boots Apotek',
    source:'https://www.boots.no/cerave-moisturising-lotion-236-ml-887863'
  },
  {
    id:'vidi-spf50', name:'Vidi Solkrem Ansikt SPF50', size:'50 ml', type:'Face sunscreen',
    image:'https://apotekfordegas-i02.mycdn.no/mysimgprod/apotekfordegas_mystore_no/images/FanV8_Vidi_Vidi_Solkrem_Ansikt_SPF50_50_ml_1.jpg/w500h500.jpg',
    imageAlt:'Vidi Sol SPF50 face sunscreen tube',
    summary:'A face sunscreen listing describes SPF50, a lightweight texture and a fragrance-free formula.',
    fit:'One researched Norwegian option to compare when choosing daytime sun protection. Texture, eye sensitivity and skin preferences still matter.',
    url:'https://www.apotekfordeg.no/products/vidi-solkrem-ansikt-spf50-50-ml', retailer:'Apotek For Deg',
    source:'https://www.vitusapotek.no/sol-fritid-og-reise/solkrem/solkrem-til-ansikt/solkrem-ansikt-sensitiv-hud'
  }
];

const V37_CHAT_TOPICS = [
  {keys:['acne','pimple','pimples','breakout','breakouts','kviser','kvise'], title:'Breakouts & acne', text:'Acne is common during puberty and it is not caused by being dirty. A gentle routine is a reasonable starting point: cleanse without scrubbing, use a moisturizer that feels comfortable, and use daytime sun protection. Avoid squeezing spots or adding several strong products at once. Some acne treatments can irritate skin, so ask a pharmacist or healthcare professional before choosing an active treatment. Painful acne, scarring or ongoing distress are good reasons to get professional advice.', guide:'acne', productIds:['cerave-cleanser','cerave-foaming-cleanser','cerave-lotion','vidi-spf50']},
  {keys:['blackhead','blackheads','pore','pores','whitehead','whiteheads','hudorm'], title:'Blackheads & clogged pores', text:'Blackheads are a type of clogged pore; they are not dirt that needs to be scrubbed out. Start with gentle cleansing and a moisturizer that suits your skin. Harsh scrubs, aggressive pore tools and repeatedly squeezing can irritate skin. Salicylic-acid products are sometimes used for clogged pores, but they can dry or irritate skin; do not stack multiple exfoliants. Ask a pharmacist for help choosing something suitable.', guide:'blackheads', productIds:['cerave-cleanser','cerave-foaming-cleanser','cerave-lotion']},
  {keys:['dry skin','dryness','tight skin','flaky','flaking','tørr hud'], title:'Dry or tight skin', text:'Dry or tight-feeling skin may feel more comfortable with a gentle cleanser, a moisturizer and less hot water. Fragrance-free products can be a helpful option for people who are sensitive to fragrance. You do not need a complicated routine. If the skin is cracked, very itchy, painful or keeps getting worse, speak with a healthcare professional.', guide:'dry-skin', productIds:['cerave-cleanser','cerave-lotion']},
  {keys:['sensitive','irritation','irritated','redness','stinging','sår hud'], title:'Sensitive or irritated skin', text:'Keep the routine simple while skin is irritated. Pause products that sting or seem to make symptoms worse, avoid scrubs and strong active ingredients, and use a gentle moisturizer that you already tolerate. Introduce new products one at a time. Persistent, painful or worsening irritation should be checked by a healthcare professional.', guide:'sensitive-skin', productIds:['cerave-cleanser','cerave-lotion']},
  {keys:['sunscreen','spf','sun cream','solkrem','sun protection'], title:'Sun protection', text:'For everyday outdoor protection, choose a broad-spectrum sunscreen with at least SPF 30, follow the label and reapply as directed, especially after swimming or sweating. The texture matters because you are more likely to use a product that feels comfortable. A face product with SPF can be one option, but it does not need to be expensive.', guide:'skincare-basics', productIds:['vidi-spf50']},
  {keys:['under eye','under-eye','eye bags','eyebag','eyebags','dark circles','mørke ringer','poser under øynene'], title:'Under-eye questions', text:'The skin around the eyes can naturally look different from day to day. Genetics, sleep, allergies and normal facial anatomy can all play a part. There is no exercise proven to remove under-eye bags or change the shape of that area. Avoid rubbing the eyes and be careful with products near them. Sudden, painful or one-sided swelling should be checked by a healthcare professional.', guide:'skincare-basics', productIds:[]},
  {keys:['eye sight','eyesight','vision','blurry','blurred','syn','øyne','eye strain','tired eyes','dry eyes'], title:'Eye comfort & eyesight', text:'Screen breaks, comfortable lighting and remembering to blink may help with eye comfort. A common reminder is the 20-20-20 rule: every 20 minutes, look at something about 20 feet away for 20 seconds. Eye exercises do not correct eyesight or replace glasses. If your vision is blurry, changing or worrying you, book an eye check with an optician or another eye-care professional.', guide:null, productIds:[]},
  {keys:['jawline','jaw','chin tuck','chin-tuck','neck tuck','neck posture'], title:'Jawline claims & neck posture', text:'Chin tucks are used in some neck-posture and mobility exercises, but they do not reshape the jaw, change bone structure or guarantee a sharper jawline. If you want a gentle posture movement, keep your head level and glide it slightly backwards without tipping it down; stop if it causes pain, dizziness or tingling. For neck pain or jaw discomfort, get advice rather than pushing through exercises.', guide:null, productIds:[]},
  {keys:['eyebrow','eyebrows','brow','brows','thicker eyebrows','thick eyebrows','eyebrow growth'], title:'Eyebrow care', text:'There is no exercise proven to make eyebrows grow thicker. Gentle grooming, avoiding over-plucking and not irritating the skin are sensible basics. Be cautious with growth serums or medications promoted online; do not use medicines or hormone products for cosmetic growth without professional advice. Sudden patchy eyebrow loss is worth discussing with a healthcare professional.', guide:'grooming', productIds:[]},
  {keys:['routine','start','beginner','skincare','skin care','what should i use'], title:'A simple skincare starting point', text:'A basic routine is usually enough to begin: use a gentle cleanser when needed, a moisturizer that suits your skin, and daytime broad-spectrum sun protection. Avoid buying lots of products at once. Add only something that addresses a real concern, introduce it gradually and follow its label. The best routine is the one that is comfortable and appropriate for your skin.', guide:'skincare-basics', productIds:['cerave-cleanser','cerave-lotion','vidi-spf50']}
];

function v37ProductCard(product){
  return `<article class="v37-product-card"><div class="v37-product-image"><img src="${product.image}" alt="${esc(product.imageAlt)}" loading="lazy" referrerpolicy="no-referrer"><span>${esc(product.type)}</span></div><div class="v37-product-copy"><div class="v37-product-title"><h3>${esc(product.name)}</h3><small>${esc(product.size)}</small></div><p>${esc(product.summary)}</p><div class="v37-fit-note"><b>Why it may fit</b><span>${esc(product.fit)}</span></div><a class="v37-retailer-link" href="${product.url}" target="_blank" rel="noopener noreferrer">View at ${esc(product.retailer)} ↗</a><small class="v37-product-disclaimer">Check current price, stock and the ingredient list with the retailer. Product details can change.</small></div></article>`;
}
function v37ProductShelf(ids,compact=false){
  const products=ids.map(id=>V37_PRODUCTS.find(p=>p.id===id)).filter(Boolean);
  if(!products.length)return '';
  return `<section class="v37-product-shelf ${compact?'is-compact':''}"><div class="v37-section-heading"><div><span class="eyebrow">RESEARCHED EXAMPLES · NORWAY</span><h2>Products worth comparing</h2><p>Examples selected for topic fit, not a universal ranking or a prescription.</p></div><span class="v37-research-date">Checked 11 Dec 2026</span></div><p class="v37-product-note">You do not need every item shown. For cleansers, compare the skin-type descriptions and choose one that feels comfortable rather than combining multiple cleansers.</p><div class="v37-products-grid">${products.map(v37ProductCard).join('')}</div></section>`;
}

function v37ChatWelcome(){
  return `<div class="v37-chat-message assistant"><span class="v37-chat-avatar">A</span><div><small>ASCENDING GUIDE HELPER</small><p>Ask about skincare, eye comfort, grooming or posture. I’ll point you to relevant information and guides.</p></div></div>`;
}
function v37ChatMessages(){
  return (window.ASCEND_V37_CHAT||[]).map(m=>{
    if(m.role==='user')return `<div class="v37-chat-message user"><div><small>YOU</small><p>${esc(m.text)}</p></div></div>`;
    const products=(m.productIds||[]).map(id=>V37_PRODUCTS.find(p=>p.id===id)).filter(Boolean);
    return `<div class="v37-chat-message assistant"><span class="v37-chat-avatar">A</span><div><small>GUIDE LIBRARY RESPONSE</small><p>${esc(m.text)}</p>${m.guide?`<button class="v37-inline-guide" data-v3-open-guide="${m.guide}">Open ${esc(window.ASCEND_GUIDES.find(g=>g.id===m.guide)?.title||'related guide')} ↗</button>`:''}${products.length?`<div class="v37-chat-products"><b>Examples to compare</b>${products.map(p=>`<a href="${p.url}" target="_blank" rel="noopener noreferrer"><img src="${p.image}" alt="" loading="lazy"><span><strong>${esc(p.name)}</strong><small>${esc(p.type)} · ${esc(p.retailer)}</small></span><i>↗</i></a>`).join('')}</div>`:''}</div></div>`;
  }).join('');
}
function v37FindChatReply(query){
  const normalized=query.toLowerCase().replace(/[’']/g,"'");
  const found=V37_CHAT_TOPICS.find(topic=>topic.keys.some(key=>normalized.includes(key)));
  if(found)return found;
  const terms=normalized.split(/\s+/).filter(x=>x.length>3);
  const guide=(window.ASCEND_GUIDES||[]).find(g=>terms.some(t=>`${g.title} ${g.summary} ${g.category}`.toLowerCase().includes(t)));
  if(guide)return {title:guide.title,text:`I found a related Ascending guide: ${guide.title}. It covers ${guide.summary.toLowerCase()} Open it for the complete learning path.`,guide:guide.id,productIds:[]};
  return {title:'Let’s narrow it down',text:'I do not have a reviewed topic answer for that wording yet. Try asking about acne, blackheads, dry skin, sunscreen, under-eye concerns, eye comfort, eyebrows or neck posture. For a new or worrying health symptom, a healthcare professional is the right person to assess it.',guide:null,productIds:[]};
}
function v37SubmitChat(){
  const input=$('#v37ChatInput'); if(!input)return;
  const query=input.value.trim(); if(!query)return;
  window.ASCEND_V37_CHAT=window.ASCEND_V37_CHAT||[];
  window.ASCEND_V37_CHAT.push({role:'user',text:query});
  const reply=v37FindChatReply(query);
  window.ASCEND_V37_CHAT.push({role:'assistant',text:reply.text,guide:reply.guide||null,productIds:reply.productIds||[]});
  const messages=$('#v37ChatMessages'); if(messages){messages.innerHTML=v37ChatWelcome()+v37ChatMessages();messages.scrollTop=messages.scrollHeight;}
  input.value='';
}

function v37ExerciseCards(){
  return `<div class="v37-wellness-grid">
    <article class="v37-wellness-card"><div class="v37-visual v37-visual-neck" aria-hidden="true"><svg viewBox="0 0 260 150"><path d="M42 130h176"/><path d="M112 123V85q0-10 10-12l13-4"/><circle cx="150" cy="48" r="23"/><path d="M129 44q18-11 41 0M143 71l-4 18M139 89l-17 26M139 89l25 26"/><path d="M190 46h30m-7-7 7 7-7 7"/><path class="accent-stroke" d="M84 34h-23m6-7-7 7 7 7"/><path class="accent-stroke" d="M93 34q12 0 20 8"/></svg><span>01 · NECK MOBILITY</span></div><div class="v37-wellness-copy"><h3>Gentle chin tuck</h3><p>A small head-glide used in some neck posture and mobility routines. It is not a jawline exercise and will not change facial structure.</p><details><summary>See the movement</summary><ol><li>Sit comfortably with your shoulders relaxed.</li><li>Keep your eyes level and gently glide your head backwards.</li><li>Do not force your chin down or push into pain.</li><li>Return to a relaxed position. Stop if you feel pain, dizziness or tingling.</li></ol></details><a href="https://www.cuh.nhs.uk/patient-information/neck-exercises-and-advice/" target="_blank" rel="noopener noreferrer">Clinical exercise illustrations ↗</a></div></article>
    <article class="v37-wellness-card"><div class="v37-visual v37-visual-eyes" aria-hidden="true"><svg viewBox="0 0 260 150"><circle cx="130" cy="74" r="52"/><path d="M83 74q47-51 94 0-47 51-94 0Z"/><circle cx="130" cy="74" r="13"/><path class="accent-stroke" d="M130 21v-12m0 130v-12M77 74H64m132 0h-13"/><path d="M130 35v17m0 44v17"/><path class="accent-stroke" d="M172 36l9-9m-93 93 9-9"/></svg><span>02 · EYE COMFORT</span></div><div class="v37-wellness-copy"><h3>Screen-break reminder</h3><p>Try the 20-20-20 reminder when your eyes feel tired: every 20 minutes, look about 20 feet away for 20 seconds. It supports comfort, not eyesight correction.</p><details><summary>Make it practical</summary><ol><li>Look away from the screen regularly.</li><li>Blink normally and adjust glare and text size.</li><li>Take a longer break when your eyes feel uncomfortable.</li><li>Arrange an eye check if vision is blurry or changing.</li></ol></details><a href="https://www.helsenorge.no/sykdom/oyesykdommer/torre-oyne/" target="_blank" rel="noopener noreferrer">Helsenorge · Dry eyes ↗</a></div></article>
    <article class="v37-wellness-card"><div class="v37-visual v37-visual-brow" aria-hidden="true"><svg viewBox="0 0 260 150"><path d="M40 96q37-43 76-6M144 90q39-39 76 5"/><path class="accent-stroke" d="M47 74q26-24 58-13M157 61q31-13 57 12"/><path d="M61 108q23 14 45 0m48 0q24 14 45 0"/></svg><span>03 · GROOMING</span></div><div class="v37-wellness-copy"><h3>Gentle eyebrow care</h3><p>Learn safe, low-pressure grooming. No exercise is proven to make brows thicker, and online growth serums are not automatically safe or effective.</p><details><summary>Good habits</summary><ol><li>Avoid over-plucking or repeatedly irritating the skin.</li><li>Use clean personal grooming tools.</li><li>Stop if the skin becomes sore or irritated.</li><li>Ask a healthcare professional about sudden patchy hair loss.</li></ol></details><a href="https://www.nhs.uk/conditions/hair-loss/" target="_blank" rel="noopener noreferrer">NHS · Hair loss information ↗</a></div></article>
    <article class="v37-wellness-card"><div class="v37-visual v37-visual-under" aria-hidden="true"><svg viewBox="0 0 260 150"><path d="M42 77q43-43 86 0-43 43-86 0Zm90 0q43-43 86 0-43 43-86 0Z"/><circle cx="85" cy="77" r="13"/><circle cx="175" cy="77" r="13"/><path class="accent-stroke" d="M54 112q31 16 62 0m28 0q31 16 62 0"/><path d="M67 40q18-14 36-5m56 0q18-9 36 5"/></svg><span>04 · UNDER-EYE INFO</span></div><div class="v37-wellness-copy"><h3>Understand under-eye changes</h3><p>Shadows and puffiness can vary naturally. There is no proven exercise that removes under-eye bags or changes the area’s anatomy.</p><details><summary>What is worth knowing</summary><ol><li>Sleep, allergies, genetics and normal anatomy can all play a role.</li><li>Avoid rubbing the eye area.</li><li>Be cautious with strong skincare products near the eyes.</li><li>Get advice for sudden, painful or one-sided swelling.</li></ol></details><span class="v37-source-caption">No exercise or cream can guarantee a change in normal anatomy.</span></div></article>
  </div>`;
}

function v37FaceCarePage(){
  const skin=(window.ASCEND_GUIDES||[]).filter(g=>g.category==='Skincare');
  const suggestions=['I have acne. Where should I start?','What helps with blackheads?','How do I look after dry skin?','What does a chin tuck actually do?'];
  return `<div class="page-view v3-page v34-page v37-face-page">
    <header class="v37-face-hero"><div class="v37-face-hero-copy"><span class="eyebrow">CARE, COMFORT & GOOD INFORMATION</span><h1>Face & skin <em>space.</em></h1><p>Practical skincare, useful tutorials and grounded answers. No face scores, no pressure and no miracle claims.</p><div class="v37-hero-actions"><a class="btn primary" href="#v37-chat">Ask Face & Skin Chat ↓</a><a class="btn secondary" href="#v37-guides">Explore guides</a></div><small>General education · Not a medical diagnosis</small></div><div class="v37-face-hero-image"><img src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1100&q=85" alt="Skincare products arranged in soft daylight" loading="lazy"><span>KEEP IT SIMPLE</span></div></header>

    <section class="v37-section-block" id="v37-guides"><div class="v37-section-heading"><div><span class="eyebrow">START WITH WHAT YOU NEED</span><h2>Explore skin guides</h2><p>Open a full tutorial with explanations, practical steps and realistic expectations.</p></div><button class="text-link" data-page="guides">All guides ↗</button></div><div class="v37-skin-guide-grid">${skin.map((g,i)=>`<article class="v37-skin-guide-card" data-accent="${i%4}"><div class="v37-skin-guide-art"><span>${g.icon}</span><small>0${i+1}</small></div><div><small>${esc(g.category)} · ${esc(g.level)}</small><h3>${esc(g.title)}</h3><p>${esc(g.summary)}</p><button class="text-link" data-v3-open-guide="${g.id}">Open full guide ↗</button></div></article>`).join('')}</div></section>

    ${v37ProductShelf(['cerave-cleanser','cerave-foaming-cleanser','cerave-lotion','vidi-spf50'])}

    <section class="v37-section-block" id="v37-wellness"><div class="v37-section-heading"><div><span class="eyebrow">LEARN WITH VISUALS</span><h2>Wellness & care library</h2><p>Short visual tutorials with honest explanations of what each habit can and cannot do.</p></div></div>${v37ExerciseCards()}</section>

    <section class="v37-chat-section" id="v37-chat"><div class="v37-chat-intro"><span class="eyebrow">YOUR QUESTION, A CLEARER ANSWER</span><h2>Face & Skin <em>Chat.</em></h2><p>Ask a topic and get a helpful route into the reviewed guide library.</p><div class="v37-chat-trust"><span>✓</span><div><b>Transparent about what it is</b><small>This version uses a curated topic library, not a live AI model. Replies are not generated by an AI service.</small></div></div></div><div class="v37-chat-panel"><div class="v37-chat-topline"><div><span class="v37-chat-status"></span><b>ASCENDING GUIDE HELPER</b></div><small>Replies are not saved</small></div><div class="v37-chat-messages" id="v37ChatMessages">${v37ChatWelcome()}${v37ChatMessages()}</div><div class="v37-chat-suggestions">${suggestions.map(s=>`<button type="button" data-v37-chat-suggestion="${esc(s)}">${esc(s)}</button>`).join('')}</div><form class="v37-chat-form" id="v37ChatForm"><input id="v37ChatInput" type="text" maxlength="280" placeholder="Ask about a topic…" aria-label="Ask Face and Skin Chat" autocomplete="off"><button class="btn primary" type="submit">Send ↗</button></form></div></section>

    <section class="v37-photo-note"><div class="v37-photo-art" aria-hidden="true">◎</div><div><span class="eyebrow">FUTURE FEATURE · NOT ACTIVE</span><h2>Optional photo-assisted skincare guidance</h2><p>This is still being researched. There is no upload, face scanner or photo analysis in this version. It will only be added when consent, privacy, deletion and real technical processing are in place.</p></div><span class="v37-planned-pill">IN DEVELOPMENT</span></section>

    <div class="v37-sources-note"><b>Research note</b><span>Product examples and source checks reviewed 11 December 2026. Retail stock, formulations and prices can change. Compare options and check packaging before buying.</span><a href="docs/PRODUCT-RESEARCH.md" target="_blank" rel="noopener noreferrer">Read research notes ↗</a></div>
  </div>`;
}

const v37OriginalGuideDetail = RENDERERS.guideDetail;
RENDERERS.guideDetail = function(){
  let html=v37OriginalGuideDetail();
  const guide=window.ASCEND_GUIDES.find(g=>g.id===state.activeGuideId);
  const productMap={
    acne:['cerave-cleanser','cerave-foaming-cleanser','cerave-lotion','vidi-spf50'],
    blackheads:['cerave-cleanser','cerave-foaming-cleanser','cerave-lotion'],
    'skin-texture':['cerave-cleanser','cerave-lotion'],
    'dry-skin':['cerave-cleanser','cerave-lotion'],
    'sensitive-skin':['cerave-cleanser','cerave-lotion'],
    'skincare-basics':['cerave-cleanser','cerave-lotion','vidi-spf50']
  };
  const products=guide?productMap[guide.id]:null;
  if(products?.length){
    const routineEnd='</div></section>\n      <section class="v34-chapter" id="v34-ch-mistakes"';
    if(html.includes(routineEnd))html=html.replace(routineEnd,`</div>${v37ProductShelf(products,true)}</section>\n      <section class="v34-chapter" id="v34-ch-mistakes"`);
  }
  return html;
};

RENDERERS.facecare=v37FaceCarePage;

const v37OldRenderNav=renderNav;
renderNav=function(){
  v37OldRenderNav();
  const brand=$('.brand-name small');if(brand)brand.textContent='PERSONAL SPACE · 3.7';
  const footer=$('.app-footer span:first-child b');if(footer)footer.textContent='3.7';
  const title=document.querySelector('title');if(title)title.textContent='ASCEND 3.7 — Your personal space';
  const current=$('#currentSection');if(current&&activePage==='facecare')current.textContent='FACE & SKIN';
};

// A small local topic helper: messages are deliberately session-only and never written to localStorage.
window.ASCEND_V37_CHAT=window.ASCEND_V37_CHAT||[];
document.addEventListener('submit',event=>{if(event.target?.id==='v37ChatForm'){event.preventDefault();v37SubmitChat();}});
document.addEventListener('click',event=>{
  const suggestion=event.target.closest('[data-v37-chat-suggestion]');
  if(suggestion){const input=$('#v37ChatInput');if(input){input.value=suggestion.dataset.v37ChatSuggestion;v37SubmitChat();}}
});
document.addEventListener('error',event=>{if(event.target instanceof HTMLImageElement&&event.target.closest('.v37-product-image')){event.target.hidden=true;event.target.closest('.v37-product-image')?.classList.add('image-unavailable');}},true);

// Update the release metadata without changing the existing V3.4 storage model.
const v37Description=document.querySelector('meta[name="description"]');if(v37Description)v37Description.content='ASCEND — practical guides, face and skin care, wellness and everyday progress.';
renderNav();
renderPage();
