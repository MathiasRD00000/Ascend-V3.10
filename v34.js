/* ASCEND 3.4 — visual system, easier guide discovery and chapter-based learning. */
'use strict';

const V34_PALETTES = [
  {id:'ember',name:'Ember',description:'Warm charcoal with clay and amber accents.',swatches:['#d99870','#e3b46b','#9d7b69']},
  {id:'lavender',name:'Lavender',description:'Soft violet, lilac and calm neutral surfaces.',swatches:['#b7a0df','#d2bfe9','#8b78b6']},
  {id:'forest',name:'Forest',description:'Muted greens with natural, earthy contrast.',swatches:['#91b89d','#b5c7a2','#668e77']},
  {id:'sandstone',name:'Sandstone',description:'Warm cream, stone and quiet bronze.',swatches:['#c6a77b','#e5d5bc','#947654']},
  {id:'midnight',name:'Midnight',description:'Graphite with a restrained cool silver-blue accent.',swatches:['#92afc3','#c2d2dc','#758da0']},
  {id:'rose',name:'Rose',description:'Muted rose, plum and soft neutral tones.',swatches:['#d29bad','#e6c2c9','#a8758c']}
];

const V34_GUIDE_DETAILS = {
  acne:{
    preparation:[['Start with what you already tolerate','Write down the cleanser, moisturizer and sunscreen you currently use. Keeping familiar products makes it easier to notice whether a new change causes irritation.'],['Set a comfort-first goal','A useful first goal is a routine that feels comfortable and is realistic to repeat. Acne is common and is not a measure of cleanliness or personal worth.'],['Get advice before adding treatment','A pharmacist, doctor or trusted adult can help you choose an age-appropriate option, especially if breakouts are painful, persistent or upsetting.']],
    methods:[['Gentle baseline routine','Use a mild cleanser when needed, a comfortable moisturizer and daytime sun protection. This is a simple foundation and avoids piling on several active products.','A good starting point when you are unsure which products suit you.','A basic routine may not be enough for every kind of acne; ask a professional if it is not settling.'],['One change at a time','If a pharmacist or clinician recommends a treatment, follow its label and introduce it gradually as directed.','Changing one thing at a time makes it easier to spot irritation and understand what is helping.','Do not combine several strong treatments or increase use faster than the instructions say.'],['Professional support','A clinician can assess persistent, painful or scarring acne and discuss suitable options.','Useful when breakouts are uncomfortable, worsening or affecting everyday wellbeing.','Do not delay getting help because of embarrassment.']],
    stepWhy:['Gentle cleansing removes sweat, sunscreen and surface residue without needing harsh friction.','Moisturizer supports comfort and can help reduce dryness from cleansing or treatment.','Sun protection helps protect skin outdoors and is especially useful when skin is irritated or using certain treatments.','A slow, single change makes reactions easier to identify and avoids overwhelming the skin.','Professional support gives you advice based on the actual symptoms rather than social-media guesses.'],
    troubleshooting:[['A cleanser leaves skin tight','Use it less often or consider a gentler option. Very hot water and repeated washing can make tightness worse.'],['A new product stings or causes a rash','Stop using it. Return to familiar products and ask a pharmacist or clinician if the reaction is strong or does not settle.'],['Breakouts are painful or leave marks','Ask a trusted adult and healthcare professional about assessment and treatment rather than trying stronger products on your own.'],['You are unsure whether a product is helping','Avoid changing several things at once. Follow professional or label instructions and keep expectations realistic.']],
    faq:[['Does acne mean skin is dirty?','No. Acne is influenced by factors such as hormones, genetics and clogged pores. Scrubbing harder does not fix it.'],['Should I squeeze spots?','Picking and squeezing can irritate skin and may increase the chance of marks. Let a spot settle and ask for advice if it is painful.'],['Do I need a complicated routine?','Usually, a simple routine is a more manageable starting point. More products do not automatically mean better care.']]
  },
  blackheads:{
    preparation:[['Know what you are looking at','Blackheads are clogged pores that appear darker at the surface. Normal pores and tiny oil filaments can look similar, so not every dot needs treatment.'],['Keep tools away from pores','Do not prepare by buying extraction tools, sharp implements or harsh peel-off products. These can injure or irritate skin.'],['Choose a gentle baseline','Have a cleanser and moisturizer that feel comfortable before considering any treatment.']],
    methods:[['Gentle cleansing and moisturizing','Cleanse gently when needed and moisturize if skin feels dry. This supports comfort without scraping the pore surface.','A sensible starting point for most people.','It will not make pores disappear, because pores are a normal part of skin.'],['Ask about a suitable treatment','A pharmacist or clinician can explain whether an age-appropriate ingredient is suitable and how to use it.','Useful when clogged pores remain a concern despite gentle basics.','Do not mix several exfoliating products or use a treatment more often than directed.'],['Leave extraction to trained care','Avoid digging, pinching or scraping. A clinician can advise if a specific skin concern needs attention.','Useful if you are tempted to use tools or the area is irritated.','DIY extraction can cause pain, swelling, irritation or infection.']],
    stepWhy:['Gentle cleansing removes surface residue without trying to scrub the pore itself.','Moisturizer helps keep the skin comfortable and reduces the urge to over-cleanse.','Avoiding tools protects the skin barrier from friction and small injuries.','A professional can help you choose an option that fits your skin and age.'],
    troubleshooting:[['The area looks unchanged','Pores are normal and may remain visible. Avoid increasing scrubbing or adding several new products.'],['Skin becomes red after a strip or scrub','Stop the irritating method, use familiar gentle care and seek advice if redness or pain persists.'],['You keep noticing tiny dots','Try not to inspect close-up images or magnified mirrors. Normal pores and oil filaments are common.']],
    faq:[['Are blackheads dirt?','No. Their darker appearance is not simply dirt on the skin.'],['Can pores be removed?','No. Pores are normal structures. Their appearance can vary, but they cannot be permanently erased.'],['Are pore strips a long-term fix?','They do not provide a lasting solution and can irritate some skin.']]
  },
  'skin-texture':{
    preparation:[['Reset the comparison','Real skin has pores, small bumps and fine lines. Camera distance, lighting and filters can exaggerate texture.'],['Decide what you actually want to improve','Focus on comfort or a symptom such as irritation, rather than trying to achieve poreless or filtered skin.'],['Review current products','Check whether frequent exfoliation or multiple new products might be contributing to sensitivity.']],
    methods:[['Gentle essentials','Keep cleansing gentle, moisturize when needed and use sun protection outdoors.','A good baseline when the main concern is appearance of normal texture.','It will not erase pores or change the basic structure of skin.'],['Pause over-exfoliation','If skin feels sore or tight, simplify the routine and pause strong exfoliating steps.','Useful when irritation may be contributing to roughness.','Persistent symptoms may have another cause; seek professional advice.'],['Professional assessment','Ask a clinician about sudden changes, persistent bumps or symptoms that concern you.','Useful when texture changes are new, uncomfortable or unclear.','Do not diagnose a skin condition from photos or online comparisons.']],
    stepWhy:['A comfort goal reduces pressure to chase an unrealistic, filtered result.','A simple routine makes it easier to see whether the skin feels better.','Avoiding harsh polishing helps prevent irritation caused by repeated friction.','Checking product claims protects you from promises that pores can be erased.'],
    troubleshooting:[['Skin looks different in photos','Lighting, camera distance, focus and image processing change how texture appears. A close-up is not a reliable measure of skin health.'],['Skin feels rough after exfoliating','Pause the exfoliating product and return to familiar gentle care. Seek advice if irritation persists.'],['You are checking texture constantly','Take a break from magnifying mirrors and close-up comparisons. Put attention on comfort and how your skin feels.']],
    faq:[['Are visible pores abnormal?','No. Pores are normal and visible on real skin.'],['Can skincare make skin look airbrushed?','No routine can guarantee filtered-looking skin. The goal is comfortable, well-supported skin.'],['Should I exfoliate every day?','Not necessarily. Strong or frequent exfoliation can irritate skin. Ask a professional before adding stronger products.']]
  },
  'dry-skin':{
    preparation:[['Notice when tightness happens','Think about whether it appears after washing, showering, cold weather or using a particular product.'],['Choose familiar basics','Use a gentle cleanser and a moisturizer that you already tolerate if possible.'],['Pause irritating experiments','Avoid trying several new products while skin is uncomfortable.']],
    methods:[['Short, lukewarm washing','Use comfortably warm rather than hot water and avoid scrubbing.','Useful when washing seems to leave skin tight.','If dryness is persistent or severe, washing changes may not be enough.'],['Simple moisturizing','Apply a comfortable, plain moisturizer after washing.','Useful for supporting the skin surface and reducing the dry feeling.','Stop a product that causes burning or a rash.'],['Reduce possible irritants','Pause products that sting, heavily fragrance or exfoliate while skin is irritated.','Useful when the routine has become complicated.','Do not ignore severe itching, cracks or persistent rash.']],
    stepWhy:['Very hot water can remove surface oils and make some skin feel drier.','A gentle cleanser removes residue without adding unnecessary friction.','Moisturizer helps support comfort after washing.','Pausing irritating products gives you a clearer picture of what may be causing discomfort.'],
    troubleshooting:[['Moisturizer stings','Stop using it and return to a product you know you tolerate. Ask a professional if the reaction continues.'],['Skin remains very itchy or cracked','Ask a trusted adult and healthcare professional for advice; persistent symptoms may need assessment.'],['You feel dry immediately after washing','Review water temperature, cleanser amount and how often you wash. Avoid scrubbing.']],
    faq:[['Should I use very hot water to loosen flakes?','No. Very hot water and scrubbing can increase irritation.'],['Do I need many moisturizing products?','Not necessarily. One comfortable moisturizer may be enough for a simple routine.'],['Is ongoing cracking normal?','Persistent cracks, bleeding, swelling or significant itching should be discussed with a healthcare professional.']]
  },
  'sensitive-skin':{
    preparation:[['Write down recent changes','Note any new cleanser, moisturizer, sunscreen, detergent or other product introduced before discomfort began.'],['Return to familiar basics','Use products you already tolerate and avoid adding new actives during a reaction.'],['Know warning signs','Swelling, blistering, severe pain or breathing difficulty needs urgent adult/medical help.']],
    methods:[['Simplify the routine','Reduce the number of products and use gentle basics.','Useful when the cause of discomfort is unclear.','A simplified routine does not replace medical assessment of a significant reaction.'],['Introduce one product carefully','Follow label directions and consider professional advice before retrying something that caused a strong reaction.','Useful when testing whether a new product is suitable.','A small-area test cannot guarantee that a product will never cause a reaction.'],['Ask for an assessment','A clinician can help identify possible causes when irritation is recurring or persistent.','Useful for repeated rash, burning or swelling.','Do not attempt to treat severe reactions through trial and error.']],
    stepWhy:['Pausing a recent irritant can prevent repeated exposure while you work out what happened.','Familiar products make it easier to avoid extra variables.','Slow changes help you notice a reaction earlier.','Recognizing warning signs helps you seek support rather than pushing through symptoms.'],
    troubleshooting:[['Burning begins after a new product','Stop the new product and rinse it off if appropriate. Ask an adult or clinician if the reaction is strong or persistent.'],['Several products seem to irritate','Stop experimenting and ask a pharmacist or clinician to review the products and symptoms.'],['You notice swelling or blistering','Seek prompt medical advice. If breathing is affected, get emergency help immediately.']],
    faq:[['Does sensitive skin mean I can never try anything new?','No. It means changes should be cautious and guided by how your skin responds.'],['Does a patch test guarantee safety?','No. It may help identify irritation, but it cannot guarantee a product will never cause a reaction.'],['Should I push through stinging?','No. Strong or ongoing stinging is a reason to stop and seek advice.']]
  },
  'skincare-basics':{
    preparation:[['Start with a short list','A gentle cleanser, moisturizer and daytime sun protection are common basics. You do not need a large collection.'],['Think about how your skin feels','Notice whether products leave your skin comfortable, tight, oily-feeling or irritated.'],['Check labels and instructions','Use products for their intended purpose and follow the directions. Ask for help if a label is unclear.']],
    methods:[['Simple three-part routine','Cleanse when needed, moisturize for comfort and use sunscreen outdoors.','A manageable starting framework for many people.','The exact products depend on comfort, skin needs and personal circumstances.'],['Keep an optional step optional','Only consider additional products when you understand their purpose and have a reason to use them.','Useful when there is a specific concern to discuss with a professional.','More steps can make irritation and confusion more likely.'],['Review rather than constantly replace','Give yourself time to learn whether familiar products suit you.','Useful for avoiding trend-driven product switching.','Ask a professional if symptoms persist or worsen.']],
    stepWhy:['Knowing the current routine helps avoid duplicate or unnecessary purchases.','A comfortable routine is easier to repeat than one that causes irritation.','Using sunscreen as directed supports protection when outdoors.','Changing one product at a time makes the result easier to understand.'],
    troubleshooting:[['You do not know which product to buy','Start with basic, fragrance-free or suitable gentle options and ask a pharmacist for help. Do not buy a full routine at once.'],['Your routine takes too long','Remove optional steps and keep only what is useful and comfortable.'],['A product causes irritation','Stop it and return to familiar basics. Seek advice if symptoms are strong or persistent.']],
    faq:[['How many products do I need?','There is no required number. A short routine is often easier to maintain.'],['Should I copy someone else’s routine?','No. Skin needs and product tolerance vary. Use another person’s routine only as general inspiration, not a rule.'],['Do expensive products work better?','Price alone does not guarantee that a product will suit you.']]
  },
  haircare:{
    preparation:[['Notice your hair and scalp needs','Think about how often your hair feels oily, dry, tangled or uncomfortable. Your routine should respond to your own experience.'],['Check what you already own','A suitable shampoo, conditioner and basic comb may be enough for many simple routines.'],['Consider your activities','Sports, weather, styling and hair length can change what feels practical.']],
    methods:[['Wash based on comfort','Choose a washing rhythm that suits your scalp and activity. Focus shampoo on the scalp and rinse thoroughly.','Useful for a routine that feels clean without being unnecessarily complicated.','There is no single washing schedule that works for everyone.'],['Condition lengths and ends','Apply conditioner where hair tends to tangle or feel dry, following the label.','Can make detangling easier for many hair types.','Keep products away from the eyes and stop if irritation occurs.'],['Gentle detangling and styling','Start at the ends and work gradually. Avoid pulling hard through knots.','Useful for reducing avoidable tugging and breakage.','If hair loss or scalp symptoms are sudden or significant, seek advice.']],
    stepWhy:['Noticing your own pattern is more useful than following a fixed internet schedule.','Using a suitable shampoo on the scalp targets where oil and residue collect.','Conditioner can help hair lengths feel easier to manage.','Gentle detangling reduces pulling and makes the routine more comfortable.'],
    troubleshooting:[['Hair feels dry after washing','Review water temperature, shampoo use and whether conditioner helps. Avoid adding several new products at once.'],['Scalp is itchy or irritated','Stop a recently introduced product and ask a healthcare professional if itching, redness or flaking persists.'],['Hair gets tangled easily','Use conditioner as directed and detangle gently from the ends upward. Avoid pulling through knots.']],
    faq:[['Do I need to wash hair every day?','Not everyone does. Washing frequency depends on scalp, hair type, activity and personal comfort.'],['Should I brush wet hair roughly?','No. Use a gentle technique and an appropriate tool to reduce pulling.'],['Are expensive hair products necessary?','No. The best choice is one that suits your hair, scalp, budget and preferences.']]
  },
  grooming:{
    preparation:[['Decide what actually helps','Choose the grooming tasks that matter to your comfort and preferences. You do not need to follow every trend.'],['Prepare clean personal tools','Keep brushes, combs and other reusable tools clean according to their instructions. Do not share items that contact skin.'],['Set up a comfortable space','Good lighting, a stable surface and enough time can make grooming calmer and safer.']],
    methods:[['Simple maintenance','Choose a small set of regular tasks such as washing, combing or organizing products.','Useful when you want a repeatable routine.','Avoid turning grooming into a long checklist that adds stress.'],['Careful tool use','Read tool instructions, use tools as intended and avoid rushing.','Useful for basic grooming tasks.','Sharp tools should be handled carefully; ask for help if you are unsure.'],['Professional help when needed','A barber or clinician can help with specialized grooming, persistent skin irritation or questions about safe tools.','Useful when a task is difficult or causes discomfort.','Do not continue a task that causes pain or injury.']],
    stepWhy:['A short list keeps the routine relevant rather than trend-driven.','Clean tools reduce the chance of spreading residue and support better hygiene.','A calm setup reduces rushing and makes it easier to use tools carefully.','Noticing irritation early helps you change the routine before discomfort worsens.'],
    troubleshooting:[['A grooming product irritates skin','Stop using it and check the label. Ask a professional if symptoms persist.'],['A tool is difficult to use safely','Do not force it. Pause and ask someone experienced to demonstrate safe use.'],['You keep buying products you do not use','Review the items you already have and decide what purpose each one serves before buying more.']],
    faq:[['Do I need a complex grooming routine?','No. Keep only the steps that support your comfort and preferences.'],['Can I share personal tools?','Avoid sharing items that contact skin or hair, especially if they are not cleaned properly.'],['Should grooming hurt?','No. Stop if something causes pain, cuts or persistent irritation.']]
  },
  sleep:{
    preparation:[['Notice your current rhythm','Think about when you usually feel alert and when you begin to wind down. A flexible pattern is more useful than chasing a perfect schedule.'],['Choose one wind-down cue','Pick a low-pressure activity such as reading, quiet music or preparing tomorrow’s essentials.'],['Make your space workable','Adjust light, noise and temperature as much as your situation allows.']],
    methods:[['Consistent cues','A similar wind-down activity can help mark the transition from a busy day to rest.','Useful when evenings feel rushed or scattered.','A routine cannot guarantee sleep every night.'],['Comfortable sleep environment','Reduce disruptive light or noise where possible and choose a comfortable temperature.','Useful when the environment is one factor you can adjust.','Do not worry if your room cannot be made perfectly quiet or dark.'],['Support for ongoing difficulty','A trusted adult or healthcare professional can help when sleep problems persist or affect everyday life.','Useful when tiredness or worry is ongoing.','Do not rely on rigid rules or punish yourself after a difficult night.']],
    stepWhy:['A repeatable cue can make it easier to shift out of stimulating activities.','Comfortable surroundings remove some avoidable distractions.','Flexible expectations reduce pressure around sleep.','Ongoing sleep concerns deserve support rather than self-blame.'],
    troubleshooting:[['You cannot fall asleep immediately','Keep the routine low-pressure. Avoid clock-watching and try a quiet activity if that feels helpful.'],['Your schedule changes','Return to your usual rhythm when practical. One late night does not mean the routine has failed.'],['You feel unusually tired during the day','Tell a trusted adult and seek healthcare advice if it continues or affects school, activities or safety.']],
    faq:[['Is one bad night a failure?','No. Sleep varies. Return to your usual routine when you can.'],['Do I need to stop using every screen?','Not necessarily. Notice whether bright or stimulating content affects you and adjust if it helps.'],['What if sleep problems keep happening?','Talk with a trusted adult and healthcare professional about ongoing difficulties.']]
  },
  movement:{
    preparation:[['Choose something you enjoy','Movement can be walking, casual sport, dancing, cycling, playing outside or gentle stretching. It does not need to be intense.'],['Check your situation','Consider weather, space, equipment, energy and any advice you have been given about activity.'],['Plan for comfort and recovery','Wear suitable clothing and footwear, take breaks and have water when appropriate.']],
    methods:[['Everyday movement','Look for enjoyable ways to move during ordinary activities.','Useful when structured workouts do not fit your interests or schedule.','There is no requirement to compete or track every activity.'],['Recreational activities','Try a sport, dance, cycling, swimming or another activity that feels fun and accessible.','Useful for combining movement with enjoyment or social time.','Adjust intensity to your comfort and take breaks.'],['Gentle mobility','Easy stretching or mobility can be a comfortable way to move.','Useful when you want a low-pressure option.','Avoid forcing stretches or continuing through pain.']],
    stepWhy:['Enjoyment makes it easier to choose an activity again.','A manageable starting point helps you learn what feels comfortable.','Recovery allows you to rest and vary activity.','Recognizing pain, dizziness or feeling unwell helps you stop and get support.'],
    troubleshooting:[['You do not feel motivated','Choose a smaller or more enjoyable activity, or take a rest day. Motivation does not need to be constant.'],['An activity causes pain or dizziness','Stop and tell a trusted adult. Seek medical advice about recurring symptoms.'],['You feel pressured to do more','Remember that movement is not punishment. Make room for rest, school, friends and other interests.']],
    faq:[['Does movement have to be intense to count?','No. Walking, playing and gentle activity are valid ways to move.'],['Should I exercise through pain?','No. Stop and get advice about pain, dizziness or feeling unwell.'],['Do I need to track every activity?','No. Tracking is optional and should not become a source of pressure.']]
  },
  style:{
    preparation:[['Start with your own wardrobe','Look at what you already own and which pieces you reach for because they feel comfortable or useful.'],['Collect inspiration thoughtfully','Save colours, textures or combinations you like without treating another person’s appearance as a standard.'],['Consider real-life needs','Weather, school, activities, comfort and laundry all affect what makes an outfit practical.']],
    methods:[['Build around existing pieces','Try a few combinations with clothes already in your wardrobe.','Useful for discovering options without buying more.','You do not need a capsule wardrobe or a particular brand.'],['Use a simple colour palette','Choose a few colours that you enjoy and see how they work together.','Useful when getting dressed feels difficult.','Treat colour guidance as inspiration, not a strict rule.'],['Save outfit combinations','Keep notes or photos of combinations you liked, if that helps you plan.','Useful for reducing decision-making on busy mornings.','Keep saved content private and avoid comparing bodies or appearance.']],
    stepWhy:['Personal inspiration makes style feel like self-expression rather than a rule.','Using existing pieces helps you learn what works before spending money.','Comfort and function matter for how an outfit works during the day.','Experimenting gives you room to change your preferences.'],
    troubleshooting:[['You feel like you have nothing to wear','Try combining familiar pieces differently and consider what is clean, comfortable and suitable for the day.'],['A trend does not feel like you','You do not have to follow it. Keep the parts you like and ignore the rest.'],['You are unsure what to buy','Wait, check what you already own and decide whether the item fills a real need.']],
    faq:[['Do I need expensive clothes to have style?','No. Personal style is about choices, comfort and combinations, not price.'],['Should I follow a trend because everyone else does?','No. Trends are optional inspiration.'],['Can my style change?','Absolutely. Interests, seasons and comfort can change over time.']]
  },
  confidence:{
    preparation:[['Choose a kind starting point','Think about an area where you would like more confidence, such as asking a question, learning a skill or setting a boundary.'],['Separate confidence from appearance','Confidence is not a score or a requirement to look a certain way. Everyone has uncertain days.'],['Identify supportive people','Think of a trusted friend, family member, teacher or counsellor you can talk to.']],
    methods:[['Skill-building','Practice a skill in small steps and notice what you learn.','Useful when confidence is connected to a task or activity.','Being a beginner is normal; progress is not perfectly linear.'],['Supportive self-talk','Use fair, neutral language rather than insults or unrealistic praise.','Useful when self-criticism makes a task feel harder.','This is a practice, not a demand to feel positive all the time.'],['Boundaries and support','Practice saying what feels okay and speaking with someone trustworthy when pressured.','Useful in friendships, online spaces and everyday decisions.','Seek help if someone ignores your boundaries or makes you feel unsafe.']],
    stepWhy:['Values give you a direction that is not based on approval or comparison.','Small skill practice can build familiarity over time.','Boundaries help you make choices that respect your needs.','Supportive relationships make it easier to handle difficult moments.'],
    troubleshooting:[['You feel unsure after a mistake','Treat it as information about what to practice, not proof of your worth.'],['You compare yourself online','Take a break from accounts or content that make you feel worse and talk to someone you trust.'],['Confidence feels impossible','Start with one small situation and get support if worries or low self-worth are affecting daily life.']],
    faq:[['Should I feel confident all the time?','No. Uncertainty is part of being human.'],['Is confidence about being the best?','No. It can mean trusting yourself to learn, make choices and ask for help.'],['What if social pressure feels overwhelming?','Talk with a trusted adult, school counsellor or another supportive person.']]
  },
  'personal-growth':{
    preparation:[['Choose one direction','Pick something you are curious about or want to learn. Avoid trying to change every part of life at once.'],['Check your available time','Consider school, rest, friends and other responsibilities before choosing an activity.'],['Make the first action specific','A small action is easier to begin than a vague goal such as “be more productive”.']],
    methods:[['Small-step planning','Break a bigger interest into an action you can complete or try in a short period.','Useful when a goal feels too large to begin.','A plan should be flexible and should not crowd out rest or relationships.'],['Learning through practice','Try a skill, hobby or project and treat mistakes as part of learning.','Useful when progress comes through repetition and feedback.','You do not need to compare your pace with anyone else.'],['Regular review','Check whether the goal still matters and change it when circumstances shift.','Useful for keeping goals relevant.','Changing direction is allowed; it is not automatically failure.']],
    stepWhy:['A meaningful direction makes a goal more personal and easier to understand.','A specific first action removes some of the uncertainty about where to start.','A gentle reminder can help without turning the goal into pressure.','Reviewing keeps the plan aligned with your real life.'],
    troubleshooting:[['You keep postponing the first step','Make it smaller and decide when or where you might try it.'],['You lose interest','Ask whether the goal still matters. You can pause, change direction or choose a different interest.'],['Your plan becomes stressful','Remove tasks and make room for rest, school, relationships and unplanned time.']],
    faq:[['Do I need several goals?','No. One meaningful goal can be enough.'],['What if I miss a planned day?','Continue when it makes sense. You do not need to restart or punish yourself.'],['Is changing a goal giving up?','Not necessarily. Reviewing and adapting is part of making a plan useful.']]
  }
};

function v34EnsureState(){
  state.appearance={palette:'ember',...(state.appearance||{})};
  if(!V34_PALETTES.some(p=>p.id===state.appearance.palette))state.appearance.palette='ember';
  state.version='3.4';
}
v34EnsureState();
function v34ApplyPalette(){
  document.documentElement.dataset.palette=state.appearance.palette;
  document.documentElement.dataset.theme=state.preferences?.theme==='light'?'light':'dark';
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.content=state.preferences?.theme==='light'?'#f7f4ef':'#171715';
}
v34ApplyPalette();

function v34CategoryTone(category){
  const c=String(category||'').toLowerCase();
  if(c.includes('skin'))return 'skin'; if(c.includes('hair'))return 'hair'; if(c.includes('groom'))return 'groom';
  if(c.includes('well'))return 'well'; if(c.includes('style'))return 'style'; return 'growth';
}
function v34Progress(guide){return typeof v3Progress==='function'?v3Progress(guide):{done:0,total:guide.steps.length,pct:0};}
function v34GuideCard(guide){
  const p=v34Progress(guide),saved=state.savedGuides.includes(guide.id),status=p.pct===100?'completed':p.pct>0?'in-progress':'new';
  return `<article class="v34-guide-card" data-v34-category="${esc(guide.category)}" data-v34-status="${status}" data-v34-title="${esc((guide.title+' '+guide.summary).toLowerCase())}" data-tone="${v34CategoryTone(guide.category)}">
    <div class="v34-guide-card-art"><span class="v34-art-orbit orbit-one"></span><span class="v34-art-orbit orbit-two"></span><span class="v34-art-icon">${guide.icon}</span><span class="v34-card-category">${esc(guide.category)}</span></div>
    <div class="v34-guide-card-body"><div class="v34-card-meta"><span>${esc(guide.level)}</span><span class="v34-status ${status}">${status==='completed'?'Completed':status==='in-progress'?'In progress':'New guide'}</span></div><h3>${esc(guide.title)}</h3><p>${esc(guide.summary)}</p>
      <div class="v34-card-progress-copy"><span>${p.done} of ${p.total} steps</span><b>${p.pct}%</b></div><div class="v34-progress-track"><span style="width:${p.pct}%"></span></div>
      <div class="v34-guide-card-actions"><button class="v34-save-button ${saved?'is-saved':''}" data-v3-action="toggle-save" data-guide-id="${guide.id}" aria-label="${saved?'Remove saved guide':'Save guide'}">${saved?'★ Saved':'☆ Save'}</button><button class="btn primary small" data-v3-open-guide="${guide.id}">${p.pct===100?'Review guide':'Open guide'} <span>↗</span></button></div>
    </div>
  </article>`;
}

function v34LibraryPage(){
  const cats=[...new Set(window.ASCEND_GUIDES.map(g=>g.category))];
  const count=window.ASCEND_GUIDES.length;
  return `<div class="page-view v3-page v34-page v34-library-page">
    ${header('YOUR PERSONAL LEARNING SPACE','The guide <em>library.</em>','Find clear, practical guides. Search a topic, narrow the category or pick up where you left off.')}
    <section class="v34-library-intro"><div class="v34-library-intro-symbol">✦</div><div><span class="eyebrow">LEARN AT YOUR OWN PACE</span><h2>Useful information, organized into clear steps.</h2><p>Every guide includes an overview, explanations, practical steps and realistic next steps. Your saved progress stays in this browser.</p></div><div class="v34-library-total"><strong>${count}</strong><span>guides to explore</span></div></section>
    <section class="v34-library-tools" aria-label="Find guides"><label class="v34-search"><span>⌕</span><input id="v34GuideSearch" type="search" placeholder="Search guides, topics or keywords…" aria-label="Search guide library"><kbd>/</kbd></label><label class="v34-sort"><span>Sort</span><select id="v34GuideSort" aria-label="Sort guides"><option value="recommended">Recommended</option><option value="az">A to Z</option><option value="progress">Most progress</option><option value="new">Not started first</option></select></label></section>
    <div class="v34-filter-row"><div class="v34-filter-group" id="v34CategoryFilters"><button class="v34-filter is-active" data-v34-category-filter="all">All topics</button>${cats.map(c=>`<button class="v34-filter" data-v34-category-filter="${esc(c)}">${esc(c)}</button>`).join('')}</div><div class="v34-filter-group status-filters" id="v34StatusFilters"><button class="v34-filter is-active" data-v34-status-filter="all">Everything</button><button class="v34-filter" data-v34-status-filter="new">Not started</button><button class="v34-filter" data-v34-status-filter="in-progress">In progress</button><button class="v34-filter" data-v34-status-filter="completed">Completed</button><button class="v34-filter" data-v34-status-filter="saved">Saved ★</button></div></div>
    <div class="v34-library-results"><span id="v34ResultCount">${count} guides</span><span>Choose a guide to open its full learning path.</span></div>
    <div class="v34-guide-grid" id="v34GuideGrid">${window.ASCEND_GUIDES.map(v34GuideCard).join('')}</div>
    <div class="v34-library-footnote"><span>ⓘ</span><p>Guides provide general educational information. Health-related content is not a diagnosis or a substitute for advice from a qualified professional.</p></div>
  </div>`;
}

function v34RenderList(items){return `<ul class="v34-content-list">${(items||[]).map(item=>`<li>${esc(item)}</li>`).join('')}</ul>`;}
function v34RenderDetail(g){
  const d=V34_GUIDE_DETAILS[g.id]||{};
  const p=v34Progress(g),rec=state.guideProgress[g.id]||{completedSteps:[]};
  const saved=state.savedGuides.includes(g.id),related=(g.related||[]).map(id=>window.ASCEND_GUIDES.find(x=>x.id===id)).filter(Boolean);
  const chapters=[['overview','Overview'],['understanding','Understand the topic'],['prepare','Before you begin'],['methods','Approaches'],['steps','Step-by-step'],['routine','Daily routine'],['mistakes','Common mistakes'],['expectations','Realistic progress'],['troubleshooting','Troubleshooting'],['support','When to get support'],['faq','Questions'],['related','Related guides']];
  const active=rec.activeChapter||'overview';
  const methodCards=(d.methods||[]).map((m,i)=>`<article class="v34-method-card"><span class="v34-method-number">0${i+1}</span><h3>${esc(m[0])}</h3><p>${esc(m[1])}</p><div><b>When it may help</b><p>${esc(m[2])}</p></div><aside><b>Keep in mind</b><p>${esc(m[3])}</p></aside></article>`).join('');
  const prepCards=(d.preparation||[]).map((m,i)=>`<article class="v34-prep-card"><span>0${i+1}</span><div><h3>${esc(m[0])}</h3><p>${esc(m[1])}</p></div></article>`).join('');
  const stepCards=g.steps.map((s,i)=>{const notes=d.stepWhy||[];const why=notes[i]||'Keep this step practical and adapt it to what feels suitable for you.';return `<label class="v34-step-card ${rec.completedSteps?.includes(i)?'is-done':''}"><input type="checkbox" data-v3-step="${g.id}" data-step-index="${i}" ${rec.completedSteps?.includes(i)?'checked':''}><span class="v34-step-check">✓</span><span class="v34-step-index">STEP ${String(i+1).padStart(2,'0')}</span><span class="v34-step-copy"><b>${esc(s[0])}</b><small>${esc(s[1])}</small><span class="v34-step-why"><strong>Why this matters</strong>${esc(why)}</span><span class="v34-step-tip"><strong>Try this</strong>Keep the action manageable. You can pause, adapt or ask for guidance rather than forcing a step that does not suit you.</span></span></label>`;}).join('');
  const faq=(d.faq||[]).map((q,i)=>`<details class="v34-faq-item"><summary><span>${esc(q[0])}</span><b>+</b></summary><p>${esc(q[1])}</p></details>`).join('');
  const troubleshooting=(d.troubleshooting||[]).map((x,i)=>`<article class="v34-trouble-card"><span>0${i+1}</span><div><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p></div></article>`).join('');
  const morning=(g.morning||[]).map((x,i)=>`<div class="v34-routine-item"><span>${String(i+1).padStart(2,'0')}</span><p>${esc(x)}</p></div>`).join('');
  const evening=(g.evening||[]).map((x,i)=>`<div class="v34-routine-item"><span>${String(i+1).padStart(2,'0')}</span><p>${esc(x)}</p></div>`).join('');
  return `<div class="page-view v3-page v34-page v34-detail-page" data-guide-id="${g.id}" data-tone="${v34CategoryTone(g.category)}">
    <button class="v34-back-link" data-page="guides"><span>←</span> All guides</button>
    <header class="v34-guide-hero"><div class="v34-hero-art"><span class="v34-hero-orbit"></span><span>${g.icon}</span></div><div class="v34-hero-copy"><div class="v34-hero-meta"><span>${esc(g.category)}</span><i>•</i><span>${esc(g.level)}</span><i>•</i><span>LEARNING GUIDE</span></div><h1>${esc(g.title)}</h1><p>${esc(g.summary)}</p><div class="v34-hero-actions"><button class="btn primary" data-v3-action="toggle-save" data-guide-id="${g.id}">${saved?'★ Saved to library':'☆ Save this guide'}</button><span class="v34-duration">${g.steps.length} practical steps · flexible pace</span></div></div></header>
    <div class="v34-guide-progress-card"><div><span class="eyebrow">YOUR LEARNING PROGRESS</span><strong>${p.pct}%</strong></div><div class="v34-progress-main"><div class="v34-progress-track"><span style="width:${p.pct}%"></span></div><small>${p.done} of ${p.total} steps checked off · saved automatically on this device</small></div>${p.pct?`<button class="v34-reset-progress" data-v3-action="clear-guide-progress" data-guide-id="${g.id}">Reset</button>`:''}</div>
    <div class="v34-guide-layout"><aside class="v34-guide-aside"><div class="v34-toc-card"><span class="eyebrow">IN THIS GUIDE</span><nav aria-label="Guide chapters">${chapters.map(([id,label],i)=>`<button class="v34-toc-link ${active===id?'is-active':''}" data-v34-chapter="${id}" data-guide-id="${g.id}"><span>${String(i+1).padStart(2,'0')}</span>${label}</button>`).join('')}</nav><div class="v34-aside-note"><b>Take it at your pace.</b><p>You can save the guide and return whenever it suits you.</p></div></div></aside>
    <article class="v34-guide-article">
      <section class="v34-chapter v34-chapter-intro" id="v34-ch-overview"><div class="v34-chapter-kicker"><span>01</span><span>START HERE</span></div><h2>What this guide covers</h2><p class="v34-lead">${esc(g.overview)}</p><div class="v34-takeaway"><span>✦</span><div><b>The key idea</b><p>${esc(g.approach?.[0]||g.summary)} You do not need to do everything at once; choose information that is relevant and comfortable for you.</p></div></div></section>
      <section class="v34-chapter" id="v34-ch-understanding"><div class="v34-chapter-kicker"><span>02</span><span>BUILD YOUR UNDERSTANDING</span></div><h2>Understand the topic</h2><p class="v34-section-intro">Before choosing an approach, it helps to understand what is normal, what can influence the topic and which common assumptions are not always reliable.</p>${v34RenderList(g.understanding)}<div class="v34-glossary-note"><b>Remember</b><p>General information can help you ask better questions, but it cannot assess your individual circumstances. If something is painful, persistent or worrying, ask a qualified professional.</p></div></section>
      <section class="v34-chapter" id="v34-ch-prepare"><div class="v34-chapter-kicker"><span>03</span><span>GET READY</span></div><h2>Before you begin</h2><p class="v34-section-intro">A little preparation can make the next steps clearer. Keep this simple and use what you already have where possible.</p><div class="v34-prep-grid">${prepCards}</div></section>
      <section class="v34-chapter" id="v34-ch-methods"><div class="v34-chapter-kicker"><span>04</span><span>CHOOSE WHAT FITS</span></div><h2>Approaches to consider</h2><p class="v34-section-intro">There is rarely one approach that suits everyone. These options explain the purpose, when they may be useful and what to keep in mind.</p><div class="v34-method-grid">${methodCards}</div></section>
      <section class="v34-chapter" id="v34-ch-steps"><div class="v34-chapter-kicker"><span>05</span><span>PUT IT INTO PRACTICE</span></div><h2>Step-by-step guide</h2><p class="v34-section-intro">Read each step, then check it off when you have completed it or decided it is useful for your routine. Progress is saved on this device.</p><div class="v34-step-list">${stepCards}</div><div class="v34-chapter-progress-note"><span>✓</span><p>There is no need to rush. You can revisit, uncheck or reset steps at any time.</p></div></section>
      <section class="v34-chapter" id="v34-ch-routine"><div class="v34-chapter-kicker"><span>06</span><span>MAKE IT PRACTICAL</span></div><h2>A routine you can adapt</h2><p class="v34-section-intro">Use these as examples, not strict rules. Keep only the parts that fit the topic and your day.</p><div class="v34-routine-grid"><section class="v34-routine-card"><div><span>☼</span><b>Morning</b></div>${morning}</section><section class="v34-routine-card"><div><span>☾</span><b>Evening</b></div>${evening}</section></div></section>
      <section class="v34-chapter" id="v34-ch-mistakes"><div class="v34-chapter-kicker"><span>07</span><span>THINGS TO WATCH FOR</span></div><h2>Common mistakes</h2><p class="v34-section-intro">These are common pitfalls, not reasons to blame yourself. Use them as reminders when deciding what works for you.</p><div class="v34-mistake-list">${(g.mistakes||[]).map((x,i)=>`<div><span>!</span><p>${esc(x)}</p></div>`).join('')}</div></section>
      <section class="v34-chapter" id="v34-ch-expectations"><div class="v34-chapter-kicker"><span>08</span><span>KEEP EXPECTATIONS REALISTIC</span></div><h2>What progress can look like</h2><div class="v34-expectation-card"><span>✧</span><p>${esc(g.expectations)}</p></div></section>
      <section class="v34-chapter" id="v34-ch-troubleshooting"><div class="v34-chapter-kicker"><span>09</span><span>IF YOU GET STUCK</span></div><h2>Troubleshooting</h2><p class="v34-section-intro">If something does not go as planned, use these common situations as a starting point. Adapt or pause where needed.</p><div class="v34-trouble-list">${troubleshooting}</div></section>
      <section class="v34-chapter" id="v34-ch-support"><div class="v34-chapter-kicker"><span>10</span><span>SUPPORT & SAFETY</span></div><h2>When to ask for support</h2><div class="v34-support-card"><span>♡</span><p>${esc(g.seekHelp)}</p></div><p class="v34-support-small">This guide is general educational information. It is not a diagnosis and does not replace advice from a qualified healthcare professional. You can involve a trusted adult when asking for support.</p></section>
      <section class="v34-chapter" id="v34-ch-faq"><div class="v34-chapter-kicker"><span>11</span><span>QUICK ANSWERS</span></div><h2>Common questions</h2><div class="v34-faq-list">${faq}</div></section>
      <section class="v34-chapter" id="v34-ch-related"><div class="v34-chapter-kicker"><span>12</span><span>KEEP EXPLORING</span></div><h2>Related guides</h2><p class="v34-section-intro">Explore related subjects when you are ready. You can return to this guide at any time.</p><div class="v34-related-grid">${related.map(x=>`<button class="v34-related-card" data-v3-open-guide="${x.id}" data-tone="${v34CategoryTone(x.category)}"><span>${x.icon}</span><small>${esc(x.category)}</small><b>${esc(x.title)}</b><i>Open guide ↗</i></button>`).join('')}</div></section>
      <div class="v34-finish-row"><div><b>Finished with this guide?</b><p>Mark the remaining steps complete only when you are comfortable doing so.</p></div><button class="btn primary" data-v3-action="mark-guide-complete" data-guide-id="${g.id}">Mark all steps complete</button></div>
      <button class="v34-back-bottom" data-page="guides">← Return to guide library</button>
    </article></div>
  </div>`;
}
function v34GuideDetailPage(){const g=window.ASCEND_GUIDES.find(x=>x.id===state.activeGuideId)||window.ASCEND_GUIDES[0];if(!g)return `<div class="page-view">${empty('Guide unavailable','This guide could not be found.','<button class="btn primary" data-page="guides">Back to guide library</button>')}</div>`;return v34RenderDetail(g);}

const v34BaseSettingsRenderer=RENDERERS.settings;
RENDERERS.settings=function(){
  const paletteCards=V34_PALETTES.map(p=>`<button class="v34-theme-card ${state.appearance.palette===p.id?'is-selected':''}" data-v34-theme="${p.id}" aria-pressed="${state.appearance.palette===p.id}"><span class="v34-theme-swatches">${p.swatches.map(c=>`<i style="--swatch:${c}"></i>`).join('')}</span><b>${p.name}</b><small>${p.description}</small><span class="v34-theme-check">✓</span></button>`).join('');
  const appearance=`<section class="v34-appearance-panel"><div class="v34-settings-title"><div><span class="eyebrow">YOUR LOOK</span><h2>Choose an appearance</h2><p>Give your workspace a color palette that feels right. Your choice is saved on this device.</p></div><span class="v34-appearance-mark">◈</span></div><div class="v34-theme-grid">${paletteCards}</div></section>`;
  const base=v34BaseSettingsRenderer();
  return base.replace('<section class="v3-settings-card">',`${appearance}<section class="v3-settings-card">`).replaceAll('ASCEND 3.3','ASCEND 3.4');
};
RENDERERS.guides=v34LibraryPage;
RENDERERS.guideDetail=v34GuideDetailPage;

// Enrich dashboard cards without changing the underlying recommendation logic.
v3GuideCard=function(guide){return v34GuideCard(guide);};

function v34ApplyLibraryFilters(){
  const grid=$('#v34GuideGrid');if(!grid)return;
  const q=($('#v34GuideSearch')?.value||'').trim().toLowerCase();
  const category=$('#v34CategoryFilters .is-active')?.dataset.v34CategoryFilter||'all';
  const status=$('#v34StatusFilters .is-active')?.dataset.v34StatusFilter||'all';
  const sort=$('#v34GuideSort')?.value||'recommended';
  const cards=$$('.v34-guide-card',grid);
  const data=cards.map(card=>({card,guide:window.ASCEND_GUIDES.find(g=>g.id===card.querySelector('[data-v3-open-guide]')?.dataset.v3OpenGuide)})).filter(x=>x.guide);
  let visible=0;
  data.forEach(({card,guide})=>{
    const p=v34Progress(guide),isSaved=state.savedGuides.includes(guide.id);
    const text=(guide.title+' '+guide.summary+' '+guide.category+' '+(guide.understanding||[]).join(' ')+' '+(guide.steps||[]).map(s=>s.join(' ')).join(' ')).toLowerCase();
    const matches=(!q||text.includes(q))&&(category==='all'||guide.category===category)&&(status==='all'||(status==='saved'?isSaved:status==='completed'?p.pct===100:status==='in-progress'?p.pct>0&&p.pct<100:p.pct===0));
    card.hidden=!matches;if(matches)visible++;
  });
  const sorted=data.filter(x=>!x.card.hidden);
  sorted.sort((a,b)=>sort==='az'?a.guide.title.localeCompare(b.guide.title):sort==='progress'?v34Progress(b.guide).pct-v34Progress(a.guide).pct:sort==='new'?v34Progress(a.guide).pct-v34Progress(b.guide).pct:0);
  sorted.forEach(x=>grid.appendChild(x.card));
  const label=$('#v34ResultCount');if(label)label.textContent=`${visible} ${visible===1?'guide':'guides'} found`;
}

function v34OpenMobileMore(){
  const groups=NAV_GROUPS.map(group=>`<section class="v34-more-group"><b>${esc(group.label)}</b>${group.items.map(([id,label,icon])=>`<button data-page="${id}"><span>${icon}</span>${esc(label)}<i>↗</i></button>`).join('')}</section>`).join('');
  $('#modal').classList.add('v34-mobile-more-modal');
  $('#modal').innerHTML=`<div class="v34-more-head"><div><span class="eyebrow">YOUR ASCEND SPACE</span><h2>Explore sections</h2><p>All your tools, grouped in one place.</p></div><button type="button" data-v34-close-more aria-label="Close menu">×</button></div><div class="v34-more-grid">${groups}<section class="v34-more-group"><b>PREFERENCES</b><button data-page="settings"><span>⚙</span>Settings<i>↗</i></button></section></div>`;
  $('#modalBackdrop').classList.remove('hidden');$('#modal').classList.remove('hidden');
}
function v34CloseMobileMore(){ $('#modal').classList.add('hidden');$('#modalBackdrop').classList.add('hidden');$('#modal').classList.remove('v34-mobile-more-modal'); }
document.addEventListener('click',event=>{
  if(event.target.closest('[data-v34-more]')){v34OpenMobileMore();return;}
  if(event.target.closest('[data-v34-close-more]')||event.target.id==='modalBackdrop'&&$('#modal').classList.contains('v34-mobile-more-modal')){v34CloseMobileMore();return;}
  if(event.target.closest('#modal.v34-mobile-more-modal [data-page]')){v34CloseMobileMore();}
  const theme=event.target.closest('[data-v34-theme]');
  if(theme){state.appearance.palette=theme.dataset.v34Theme;v34ApplyPalette();save();renderPage();toast(`${V34_PALETTES.find(p=>p.id===state.appearance.palette)?.name||'Theme'} theme applied.`);return;}
  const cat=event.target.closest('[data-v34-category-filter]');
  if(cat){$('#v34CategoryFilters')?.querySelectorAll('.v34-filter').forEach(b=>b.classList.toggle('is-active',b===cat));v34ApplyLibraryFilters();return;}
  const stat=event.target.closest('[data-v34-status-filter]');
  if(stat){$('#v34StatusFilters')?.querySelectorAll('.v34-filter').forEach(b=>b.classList.toggle('is-active',b===stat));v34ApplyLibraryFilters();return;}
  const chapter=event.target.closest('[data-v34-chapter]');
  if(chapter){
    const id=chapter.dataset.guideId,key=chapter.dataset.v34Chapter,section=$(`#v34-ch-${key}`);
    if(section){state.guideProgress[id]??={completedSteps:[]};state.guideProgress[id].activeChapter=key;save();chapter.closest('nav')?.querySelectorAll('.v34-toc-link').forEach(b=>b.classList.toggle('is-active',b===chapter));section.scrollIntoView({behavior:state.preferences.reducedMotion?'auto':'smooth',block:'start'});}
    return;
  }
});
document.addEventListener('input',event=>{if(event.target.id==='v34GuideSearch')v34ApplyLibraryFilters();});
document.addEventListener('change',event=>{if(event.target.id==='v34GuideSort')v34ApplyLibraryFilters();});

// Keyboard shortcut / focuses the guide search only when the library is open.
document.addEventListener('keydown',event=>{
  if(event.key==='/'&&!event.ctrlKey&&!event.metaKey&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)&&activePage==='guides'){
    event.preventDefault();$('#v34GuideSearch')?.focus();
  }
});

// Preserve the reader's scroll position when checking a practical step.
const v34OriginalCompleteStep=completeV3Step;
completeV3Step=function(id,index,checked){
  const y=window.scrollY;
  v34OriginalCompleteStep(id,index,checked);
  requestAnimationFrame(()=>window.scrollTo({top:y,behavior:'auto'}));
};


// Keep V3.4 appearance defaults and labels after resets, navigation and backup imports.
const v34BaseRenderPage=renderPage;
renderPage=function(){
  v34BaseRenderPage();
  if(activePage==='guideDetail'){
    const guide=window.ASCEND_GUIDES.find(g=>g.id===state.activeGuideId);
    const chapter=guide&&state.guideProgress[guide.id]?.activeChapter;
    if(chapter&&chapter!=='overview')requestAnimationFrame(()=>document.getElementById(`v34-ch-${chapter}`)?.scrollIntoView({behavior:'auto',block:'start'}));
  }
};
const v34BaseRenderNav=renderNav;
renderNav=function(){
  v34BaseRenderNav();
  const brand=$('.brand-name small');if(brand)brand.textContent='PERSONAL SPACE · 3.4';
  const footer=$('.app-footer span:first-child b');if(footer)footer.textContent='3.4';
  const mobile=$('#mobileNav');
  if(mobile)mobile.innerHTML=[['home','Home','⌂'],['guides','Guides','▤'],['routines','Routines','◷'],['facecare','Care','◉']].map(([id,label,icon])=>navButton(id,label,icon,true)).join('')+`<button class="nav-item v34-more-nav" type="button" data-v34-more><span class="nav-icon">＋</span><span>More</span></button>`;
};
const v34BaseAction=action;
action=function(name){
  if(name==='reset-data'){
    v34BaseAction(name);
    v34EnsureState();v34ApplyPalette();save();
    return;
  }
  v34BaseAction(name);
};
importFile=function(file){
  if(!file)return;
  const reader=new FileReader();
  reader.onload=()=>{
    try{
      const parsed=JSON.parse(reader.result);
      if(!parsed||typeof parsed!=='object')throw new Error('Invalid backup');
      state={...defaults(),...parsed,version:'3.4',profile:{...defaults().profile,...(parsed.profile||{})},preferences:{...defaults().preferences,...(parsed.preferences||{})},wellness:{...defaults().wellness,...(parsed.wellness||{})}};
      ensureV3State();v34EnsureState();v34ApplyPalette();save();renderNav();renderPage();toast('Backup imported.');
    }catch(error){toast('That file could not be imported.');}
  };
  reader.readAsText(file);
};

// Keep brand/version labels synchronized with the build.
const v34Brand=$('.brand-name small');if(v34Brand)v34Brand.textContent='PERSONAL SPACE · 3.4';
const v34Footer=$('.app-footer span:first-child b');if(v34Footer)v34Footer.textContent='3.4';
const v34Title=document.querySelector('title');if(v34Title)v34Title.textContent='ASCEND 3.4 — Your personal space';
const v34CurrentSection=$('#currentSection');if(v34CurrentSection&&activePage==='guideDetail')v34CurrentSection.textContent='YOUR GUIDE';
renderPage();
