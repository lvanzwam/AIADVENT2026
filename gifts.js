import {agentWorkshop,slideWorkshop,skillWorkshop} from './workshop.js';
import {el,action,link,cards,details,prompt,section,copy} from './ui.js';
import {settings} from './settings.js';
import {builder} from './builder.js?v=finale2026';
import {radar} from './radar.js';
import {quiz} from './quiz.js';

const subtitles={
  18:'A tiny annoyance. A wildly unnecessary invention.',
  23:'Some dreams are waiting to be remembered.',
  20:'Your personality. Your adventure.',
  16:'One you. Three lives. Infinite possibilities.',
  21:'Your past is about to testify.',
  17:'Your imagination. Brought to life with AI.',
  1:'A little digital companion with a big personality.',13:'Three spreadsheet tools and three prompts for the work already on your desk.',14:'Same AI. Different personality.',
  2:'Your weekly briefing on AI laws, safety and deadlines.',3:'Give a meeting assistant its instructions, calendar tools and permissions.',
  4:'Turn over a card to see what the term means in practice.',5:'A response style that helps you take one manageable step.',
  6:'Turn a report, a rough idea or an existing deck into a clearer presentation.',
  7:'Personalize your AI, get better answers and make it work the way you do.',
  8:'Teach once. Reuse anytime.',9:'Find a repeatable task worth turning into a skill.',
  10:'Build a study session around one question at a time.',11:'Turn a few writing samples into reusable instructions.',
  12:'Real AI stories. Unexpected answers.',15:'Your interests. Your stories. Your very own edition.',24:'Think smarter. Prompt better. A Christmas special.'
};
const terms=[
 ['LLM','Large language model','Generates and interprets language.','Draft a reply to a customer’s question.'],
 ['RAG','Retrieval-augmented generation','Looks up relevant material before composing an answer.','Answer a leave question using the company handbook.'],
 ['MCP','Model Context Protocol','A standard for connecting AI applications with tools and context.','Connect an assistant to a document collection.'],
 ['API','Application programming interface','A defined way for software to request data or actions.','Ask a calendar service for tomorrow’s appointments.'],
 ['HITL','Human in the loop','A person reviews or approves an action.','Approve a message before an assistant sends it.'],
 ['MAS','Multi-agent system','Multiple agents work together on a task.','One agent gathers sources and another reviews the draft.'],
 ['OCR','Optical character recognition','Extracts text from a photograph or scan.','Read the total on a scanned receipt.'],
 ['RPA','Robotic process automation','Automates repeated actions in software.','Move invoice numbers between two business applications.'],
 ['JSON','JavaScript Object Notation','A structured text format for exchanging data.','Store a gift number and title together.'],
 ['AI Agent','AI agent','Uses information and tools to pursue a goal.','Find a meeting slot and book it after approval.']
];
function glossary(root){
  const grid=el(root,'div','','flashcards');terms.forEach(([term,name,meaning,example])=>{
    const b=action(grid,'',()=>{const flipped=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',!flipped);front.hidden=!flipped;back.hidden=flipped},'flash');
    b.setAttribute('aria-expanded','false');const front=el(b,'span');el(front,'strong',term);el(front,'small',name);
    const back=el(b,'span');back.hidden=true;el(back,'b',term);el(back,'span',meaning);el(back,'small',example);
  });copy(root,'Copy glossary',terms.map(t=>t.join(' — ')).join('\n\n'));
}
function calm(root,links,prompts){
  el(root,'h3','What changes when you turn the skill on?');
  el(root,'p','The skill gives your assistant a reusable set of writing instructions. Here is the same question answered two ways.');
  el(root,'blockquote','You ask: “I need to send an invoice today. I keep putting it off. Where do I start?”');
  const compare=el(root,'div','','reply-pair');
  for(const [title,answer] of [['Before the skill','Gather your client details, locate your template, check the invoice number and rates, enter the line items, verify the total and draft an email.'],['After the skill','Open your last invoice. That’s your only step for now. Tell me when it’s open.']]){
    const card=el(compare,'section');el(card,'h4',title);el(card,'p',answer);
  }
  el(root,'p','Illustrative replies. The second version puts one small action first and waits before adding more.','note');
  section(root,'Set it up');
  const setup=el(root,'div','','calm-setup');
  const g=details(setup,'I use ChatGPT');g.open=true;
  el(g,'p','Open Settings → Personalization → Custom Instructions on the web. Enable customization, paste the text below and save. On mobile, look for Customize ChatGPT. Try the invoice question in a new chat.');
  el(g,'p',prompts[3][1]);copy(g,'Copy instructions for ChatGPT',prompts[3][1]);
  link(g,'OpenAI setup guide ↗','https://help.openai.com/en/articles/8096356');
  const c=details(setup,'I use Claude Code');
  el(c,'p','Download the original file below. Save it in your project at .claude/skills/i-have-adhd/SKILL.md. In Claude Code, type /i-have-adhd, then ask your question. Say “stop adhd mode” to turn it off.');
  section(root,'Try a one-time prompt');
  const choices=el(root,'div','','calm-choices'),panel=el(root,'div','','calm-answer');
  const labels=['Organize my thoughts','Find my first step','Simplify information'];
  const buttons=labels.map((label,i)=>{
    const b=action(choices,'',()=>{buttons.forEach((v,j)=>v.setAttribute('aria-pressed',j===i));panel.replaceChildren();el(panel,'h3',prompts[i][0]);el(panel,'p',prompts[i][1]);copy(panel,'Copy prompt',prompts[i][1])});
    el(b,'i',['✧','❧','≈'][i]);el(b,'strong',label);el(b,'small',prompts[i][0]);return b;
  });
  const source=el(root,'div','','skill-source');
  el(source,'strong','Original skill · Ayoub Ghriss · MIT');
  link(source,'Read the complete SKILL.md ↗',links[0][1]+'/blob/main/skills/i-have-adhd/SKILL.md');
  link(source,'Download the skill','./resources/i-have-adhd/SKILL.md').download='SKILL.md';

}
function impossible(root,links,prompts){
  el(root,'p','Take one tiny annoyance, add two unrelated objects, and invent something that definitely should not exist.');
  const demo=el(root,'section','','memory-demo');
  el(demo,'small','INVENTION LAB · FICTIONAL DEMO','eyebrow');
  const scene=el(demo,'div','','invention-scene');scene.setAttribute('aria-hidden','true');
  const sky=el(scene,'div','','invention-sky');
  for(const [x,y,delay,size] of [[10,23,0,13],[22,62,490,7],[32,15,180,9],[64,17,100,6],[74,68,290,11],[87,28,410,15],[90,64,80,6],[12,72,270,5],[54,9,330,10],[79,12,220,7]]){
    const star=el(sky,'i','✦','invention-star');star.style.cssText=`--x:${x}%;--y:${y}%;--delay:${delay}ms;--size:${size}px`;
  }
  const box=el(scene,'div','','invention-box');
  for(const cls of ['invention-glow','invention-base','invention-lid','invention-bow'])el(box,'i','',cls);
  const spray=el(scene,'div','','invention-spray');
  for(let i=0;i<13;i++){
    const angle=Math.PI*(.09+.82*i/12),range=60+(i%4)*19;
    const star=el(spray,'i',i%3?'✦':'✧','invention-spark');star.style.cssText=`--dx:${Math.cos(angle)*range}px;--dy:${-Math.sin(angle)*range}px;--delay:${i%4*31}ms`;
  }
  const reveal=el(demo,'div','','invention-result');reveal.setAttribute('aria-live','polite');
  const ideas=[
    ['The Deadline Toaster','Miss a deadline? It prints a motivational speech on your toast. The speech gets longer every time you press snooze.'],
    ['The Sock Telescope','Look through it to find a missing sock. It only works if you’re already wearing its partner.'],
    ['The Weather Teacup','Your tea changes colour when it’s about to rain. In Amsterdam, it has learned to stay purple.']
  ];
  let next=0;
  action(demo,'Reveal an invention',()=>{
    const [name,description]=ideas[next++%ideas.length];
    scene.classList.add('is-open');
    spray.classList.remove('is-sparkling');
    // Restart the short burst even when the previous reveal has finished.
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      void spray.offsetWidth;spray.classList.add('is-sparkling');
    }
    reveal.replaceChildren();el(reveal,'h3',name);el(reveal,'p',description);
  },'primary-action');
  section(root,'Make up your own');
  copy(root,'Copy the Magic Prompt',prompts[0][1]);
  el(details(root,'Read the full prompt'),'p',prompts[0][1],'prompt');
  const nav=el(root,'div','','sketch-assistants');links.forEach(([name,url])=>link(nav,name,url));
}

export function renderGift(root,modal,n,data,{preview}){
  modal.className='day-'+n;root.replaceChildren();
  const head=el(root,'header','','gift-head');el(head,'small','December '+String(n).padStart(2,'0')+'   ✦   2026','eyebrow');
  const title=el(head,'h2',n===5?'ADHD-Friendly AI':data?.[0]||'A gift in the making');title.id='gift-title';
  if(subtitles[n])el(head,'p',subtitles[n],'subtitle');
  const body=el(root,'div','','gift-body');
  if(!data){el(body,'p','This gift is still being prepared. Return to this door for its reveal.');return}
  const [,links,prompts]=data;
  if(n===18){impossible(body,links,prompts);return}
  if(n===23){
    const art=el(body,'img','','parallel-art');art.src='./assets/wishes-2027.svg';art.alt='An enchanted Christmas envelope with a snowy cottage and golden stars';
    el(body,'p','May 2027 bring your forgotten dreams to life.','parallel-ending');
    el(body,'p','Rediscover the dreams, little joys and forgotten ambitions hidden in your conversations with AI.');
    section(body,'Your Christmas gift includes:');const list=el(body,'ul');['Twelve personal wishes — one for each month of 2027.','Rediscovered dreams and meaningful memories.','A personalised illustrated New Year’s card.','A heartfelt letter to your future self.'].forEach(s=>el(list,'li',s));
    copy(body,'✦ Copy the Magic Prompt',prompts[0][1]).classList.add('wishes-copy');
    const full=details(body,'View full prompt');el(full,'p',prompts[0][1],'prompt');
    const nav=el(body,'div','','sketch-assistants');links.forEach(([name,url])=>link(nav,name,url));
    el(body,'p','Your experience depends on the conversation history your AI can access. Image generation depends on your assistant.','note');
    el(body,'p','Not another list of goals. A little magic for your future.','parallel-ending');return;
  }
  if(n===20){
    const lights=el(head,'div','','sketch-lights');lights.setAttribute('aria-hidden','true');head.insertBefore(lights,title);for(let i=0;i<11;i++)el(lights,'i');
    const art=el(head,'img','','parallel-art');art.src='./assets/travel-challenge.svg';art.alt='Snowy village, mountain sleeper train and northern lights cabin';
    el(body,'p','Discover three extraordinary adventures inspired by your interests, travel preferences and forgotten dreams.');
    section(body,'Your travel challenge');const steps=el(body,'ol');['Copy the magic prompt.','Answer three short travel questions.','Discover three personalised itineraries, secret missions and travel posters.'].forEach(s=>el(steps,'li',s));
    copy(body,'✦ Copy Magic Prompt',prompts[0][1]).classList.add('travel-copy');
    const full=details(body,'View full prompt');el(full,'p',prompts[0][1],'prompt');
    const nav=el(body,'div','','sketch-assistants');links.forEach(([name,url])=>link(nav,name,url));
    el(body,'p','Illustrative travel imagery. Verify prices and routes before booking. Image generation depends on your assistant.','note');return;
  }
  if(n===16){
    const lights=el(head,'div','','sketch-lights');lights.setAttribute('aria-hidden','true');head.insertBefore(lights,title);for(let i=0;i<11;i++)el(lights,'i');
    const art=el(head,'img','','parallel-art');art.src='./assets/parallel-universe.svg';art.alt='Three illustrated example film posters: The Inventor, The Artist and The Explorer';
    el(body,'p','What if your life had taken a completely different turn? Discover three alternative versions of yourself, brought to life through cinematic stories and personalised movie posters.');
    section(body,'Your ticket to another reality');const steps=el(body,'ol');['Copy the magic prompt.','Answer three creative questions.','Discover your three parallel lives.'].forEach(s=>el(steps,'li',s));
    copy(body,'✦ Copy Magic Prompt',prompts[0][1]).classList.add('parallel-copy');
    const full=details(body,'View full prompt');el(full,'p',prompts[0][1],'prompt');
    const nav=el(body,'div','','sketch-assistants');links.forEach(([name,url])=>link(nav,name,url));
    el(body,'p','Image-generation capabilities required. Claude may require a separate image tool.','note');
    el(body,'p','Somewhere in another universe, your story is just beginning.','parallel-ending');return;
  }
  if(n===21){
    const lights=el(head,'div','','sketch-lights');lights.setAttribute('aria-hidden','true');head.insertBefore(lights,title);for(let i=0;i<11;i++)el(lights,'i');
    const art=el(body,'img','','memory-archive-art');art.src='./assets/memory-archive.svg';art.alt='Christmas detective archive with letters, magnifying glass and True or False cards';
    el(body,'p','Rediscover forgotten opinions, hilarious remarks and unexpected moments from your own chat history.');
    const demo=el(body,'div','','memory-demo');el(demo,'small','ILLUSTRATIVE EXAMPLE · NOT YOUR CHAT HISTORY');el(demo,'h3','Did I once call my coffee machine a better colleague than my laptop?');
    const choices=el(demo,'div','','memory-choices');const answer=el(demo,'p','','note');answer.hidden=true;
    for(const word of ['TRUE','FALSE'])action(choices,word,()=>{answer.hidden=false;answer.textContent='This is a fictional example. In your own game, AI reveals the real evidence, original quote, chat title and date when available.'});
    section(body,'How it works');const steps=el(body,'ol');['Copy the magic prompt.','Open an AI assistant with access to your previous conversations.','Answer 15 questions, uncover the evidence and earn your personal award.'].forEach(s=>el(steps,'li',s));
    copy(body,'✦ Copy Magic Prompt',prompts[0][1]).classList.add('memory-copy');const full=details(body,'View full prompt');el(full,'p',prompts[0][1],'prompt');
    const nav=el(body,'div','','sketch-assistants');links.forEach(([name,url])=>link(nav,name,url));
    el(body,'p','History access varies by assistant and settings. If older chats are unavailable, share selected excerpts. Never assume a quote or date is verified.','note');return;
  }
  if(n===17){
    const lights=el(head,'div','','sketch-lights');lights.setAttribute('aria-hidden','true');head.insertBefore(lights,title);for(let i=0;i<11;i++)el(lights,'i');
    el(body,'p','Turn any drawing into a beautiful, realistic artwork — complete with your original sketch and its AI transformation.');
    const fig=el(body,'figure','','sketch-example');el(fig,'figcaption','EXAMPLE PREVIEW');const img=el(fig,'img');img.src='./assets/sketch-example.svg';img.alt='Original sketch and realistic cat transformation';
    section(body,'How it works');const steps=el(body,'ol');['Take a photo of your drawing.','Upload it to your AI tool and paste the prompt.','Get your personalised Before & After artwork.'].forEach(s=>el(steps,'li',s));
    copy(body,'✦ Copy Magic Prompt',prompts[0][1]).classList.add('sketch-copy');
    const full=details(body,'View full prompt');el(full,'p',prompts[0][1],'prompt');
    const nav=el(body,'div','','sketch-assistants');links.forEach(([name,url])=>link(nav,name,url));
    el(body,'p','Image-generation capabilities required. Claude may require a separate image tool.','note');return;
  }
  if(n===19){
    const files=[
      ['“Craig — stop and read this. I broke something.”','Claude Code, as reported by TechRadar','48,218','FILES DELETED','A developer asked AI to repair software without touching the original files. The agent reportedly deleted 48,218 working files and damaged the local Git repository.','Treating a prompt as a safety mechanism.','A good prompt is not a backup.','TechRadar · September 2026','https://www.techradar.com/pro/security/i-broke-something-a-claude-code-ai-agent-deleted-48-000-files-in-just-over-100-seconds-then-apologized-for-doing-so'],
      ['“And this goes on and on.”','Reddit · First-person account','∞','THE CORRECTION LOOP','A Reddit user described AI suggesting fixes that failed, then generating new explanations and fixes without reconsidering the original assumptions.','Correcting the output without questioning the assumptions.','Stop the loop. Verify. Restart.','Reddit · r/ChatGPT','https://www.reddit.com/r/ChatGPT/comments/1qliqds/has_anyone_noticed_that_chatgpt_does_not_admit_to/'],
      ['The Chatbot That Cost $812','Air Canada · Tribunal decision','812.02','CAD AWARDED','Air Canada’s chatbot incorrectly told a passenger that a discounted fare could be requested after travel. A tribunal held the airline responsible and awarded CAD $812.02, including damages, interest and fees.','The chatbot contradicted the airline’s actual policy.','A confident answer is not a verified answer.','Civil Resolution Tribunal · February 2024','https://www.canlii.org/en/bc/bccrt/doc/2024/2024bccrt149/2024bccrt149.html'],
      ['When confidential code leaves the company','Editorial headline','PRIVATE','DATA IS NOT A PROMPT','Samsung restricted employee use of generative AI after sensitive internal code was reportedly uploaded to ChatGPT.','Treating an external AI service as an approved place for confidential information.','Check company policy before uploading work data.','Bloomberg · May 2023','https://www.bloomberg.com/news/articles/2023-05-02/samsung-bans-chatgpt-and-other-generative-ai-use-by-staff-after-leak']
    ];
    el(body,'p','Real stories. Real mistakes. Real lessons.');
    const tabs=el(body,'div','','mistake-tabs'),panel=el(body,'div','','mistake-panel');
    let current=0;const buttons=files.map((_,i)=>action(tabs,'FILE 0'+(i+1),()=>show(i)));
    function show(i){current=i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));panel.replaceChildren();const f=files[i];
      const hero=el(panel,'div','','mistake-hero');el(hero,'small','THE AI MISTAKE FILES / 0'+(i+1));el(hero,'h3',f[0]);el(hero,'small',f[1]);
      const art=el(hero,'div','','mistake-art');
      const visuals=[
        Array.from({length:35},(_,k)=>'<g transform="translate('+(12+k%9*34)+' '+(8+Math.floor(k/9)*28)+')"><path d="M0 0H15L23 8V24H0Z" fill="#d2bd8c" opacity=".45"/><path d="M0 0L23 24M23 0L0 24" stroke="#b6564e" stroke-width="2"/></g>').join(''),
        '<circle cx="160" cy="56" r="48" fill="none" stroke="#d7bb83" stroke-width="3" stroke-dasharray="5 5"/><path d="M112 48L103 64L123 61" fill="none" stroke="#d7bb83" stroke-width="3"/><text x="42" y="24" fill="#e2c38b" font-size="10">ASK AGAIN</text><text x="245" y="95" fill="#e2c38b" font-size="10">STILL BROKEN</text>',
        '<g fill="#d7bb83" opacity=".5"><rect x="12" y="12" width="95" height="8"/><rect x="12" y="25" width="85" height="8"/><rect x="12" y="38" width="98" height="8"/><rect x="12" y="51" width="75" height="8"/><rect x="12" y="64" width="92" height="8"/><rect x="12" y="77" width="85" height="8"/><rect x="12" y="90" width="98" height="8"/><rect x="246" y="40" width="60" height="8"/><rect x="246" y="58" width="44" height="8"/></g>',
        '<g stroke="#d7bb83" fill="none" stroke-width="3"><rect x="12" y="30" width="42" height="65" rx="4"/><path d="M22 30V20a11 11 0 0 1 22 0v10M266 35h40v60h-40zM54 62h212" stroke-dasharray="5 4"/></g>'
      ];
      art.innerHTML='<svg viewBox="0 0 320 112" aria-hidden="true">'+visuals[i]+'<rect x="55" y="20" width="210" height="72" rx="6" fill="#192e2a" stroke="#d7bb83"/><text x="160" y="55" fill="#f3d9a5" font-size="29" font-weight="bold" text-anchor="middle">'+f[2]+'</text><text x="160" y="75" fill="#e2c38b" font-size="10" text-anchor="middle">'+f[3]+'</text></svg>';
      if(i===1)hero.style.background='#702c3b';
      const content=el(panel,'div','','mistake-content');el(content,'h4','What happened?');el(content,'p',f[4]);el(content,'small','THE MISTAKE','mistake-label');el(content,'p',f[5]);el(content,'small','THE TAKEAWAY','takeaway-label');el(content,'h4',f[6]);el(content,'p',f[7],'note');link(content,'Read original source ↗',f[8],'mistake-source');
      const nav=el(content,'div','','mistake-nav');const prev=action(nav,'Previous',()=>show(current-1));prev.disabled=i===0;el(nav,'span',(i+1)+' / '+files.length);const next=action(nav,'Next file',()=>show(current+1));next.disabled=i===files.length-1;
    }show(0);return;
  }
  if(n===1){
    const preview=el(body,'div','','cards');
    for(const [icon,name] of [['🐉','Pixel dragon'],['🐈','Playful cat'],['🦊','Cozy fox']]){const c=el(preview,'div','','resource');el(c,'span',icon).style.fontSize='3rem';el(c,'strong',name)}
    el(body,'p','Interactive AI Pet · No coding · Works offline');
    section(body,'How it works');
    const steps=el(body,'ol');['Copy the magic prompt and open ChatGPT.','Answer five questions to personalize your pet.','Save the generated HTML file and open it in your browser.'].forEach(t=>el(steps,'li',t));
    const d=details(body,'The Magic Prompt');el(d,'p',prompts[0][1],'prompt');copy(body,'Copy Prompt',prompts[0][1]);cards(body,links);
    el(body,'p','The demo runs locally with scripted reactions, not live AI. Keep the tab open for reminders.','note');return
  }
  if(n===22){
    const hero=el(body,'div','','hidden-universe-hero');
    const img=el(hero,'img');img.src='./hidden-universe.svg';img.alt='Original illustration of a miniature winter city inside a golden glass ornament';img.style.cssText='display:block;width:100%;height:auto;border-radius:12px';
    const tagline=el(hero,'p','One artwork. A thousand memories.');tagline.style.cssText='text-align:center;font-style:italic;color:#a27a40';
    el(body,'p','Turn your 2026 into a spectacular personalised artwork filled with hidden memories, meaningful objects and secret details inspired by your real life.');
    el(body,'p','Explore your universe, solve hidden-object riddles and rediscover your year through art.');
    section(body,'How to use');
    el(body,'p','Copy the prompt, answer a few creative questions and let AI bring your personal universe to life.');
    copy(body,'✦ Copy Magic Prompt',prompts[0][1]).classList.add('primary-action');
    const assistants=el(body,'div','','personality-assistants');
    assistants.style.cssText='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:14px 0';
    links.forEach(([name,url])=>{const a=link(assistants,name,url,'personality-assistant');a.style.cssText='display:flex;align-items:center;justify-content:center;min-height:44px;padding:8px 4px;border:1px solid #bca77d;border-radius:10px;background:#fffaf0;color:#234437;text-decoration:none;font-size:clamp(12px,3.5vw,16px);font-weight:600;box-sizing:border-box;text-align:center;white-space:nowrap';});
    el(body,'p','Image-generation capabilities required.','note');
    return;
  }
  if(n===15){
    // A compact editorial gift: festive cover, three instructions, outcome and one full prompt.
    const magazine=el(body,'section','','magazine-gift');
    const showcase=el(magazine,'div','','magazine-showcase');
    const cover=el(showcase,'div','','magazine-cover');
    el(cover,'div','THE WINTER EDITION  •  DECEMBER 2026','magazine-cover-top');
    el(cover,'div','THE','magazine-cover-kicker');
    el(cover,'div','CURIOUS','magazine-cover-name');
    el(cover,'div','EDITION','magazine-cover-name magazine-cover-name-last');
    const artwork=el(cover,'div','','magazine-art');
    const arch=el(artwork,'div','','magazine-arch');
    for(let i=0;i<5;i++)el(arch,'i','','magazine-pine magazine-pine-'+i);
    for(let i=0;i<11;i++)el(artwork,'i','','magazine-snow magazine-snow-'+i);
    el(cover,'div','A little wonder, made just for you.','magazine-cover-tagline');
    el(cover,'div','01 / YOUR PERSONAL ISSUE','magazine-cover-footer');
    const ribbon=el(showcase,'div','','magazine-ribbon');
    el(ribbon,'span','✦ SPECIAL CHRISTMAS GIFT ✦');
    el(magazine,'p','One prompt. One personal magazine. Ten beautifully designed pages.','magazine-intro');
    const guide=el(magazine,'div','','magazine-guide');
    el(guide,'h3','Unwrap your magazine');
    const steps=el(guide,'ol','','magazine-steps');
    for(const t of ['Copy the prompt into ChatGPT.','Answer five quick questions.','Download your personalised HTML magazine.'])el(steps,'li',t);
    const outcome=el(magazine,'section','','magazine-outcome');
    el(outcome,'span','WHAT YOU WILL CREATE','magazine-label');
    el(outcome,'h3','Your own interactive magazine');
    el(outcome,'p','A personalised cover, 10 complete editorial pages, original illustrations, discoveries, a quiz, bookmarks and a secret surprise — all in one offline HTML file.');
    const actions=el(magazine,'div','','magazine-actions');
    copy(actions,'✦ Copy the Magic Prompt',prompts[0][1]);
    const full=details(magazine,'Read the full prompt');
    el(full,'p',prompts[0][1],'prompt');
    el(magazine,'p','The AI creates the magazine after you answer its questions. Your result and visual style will depend on the AI tool you use.','note');
    return;
  }
  if(n===14){
    el(body,'p','One question. Six personalities. Completely different responses.','personality-intro');
    const examples=[
      'Why did you commit to 14 tasks in the first place? Your plan is unrealistic. Identify what actually needs to be done tomorrow.',
      'Fourteen tasks? An impressive attempt to fit a working week into a Tuesday. Pick three priorities before your calendar files a complaint.',
      'Rank your tasks by impact and urgency. Complete the three highest-impact tasks first. Delegate, automate or postpone the rest.',
      'Let’s explore why your list contains 14 tasks. Are they equally important, or are you confusing being busy with making progress?',
      'Forget the traditional to-do list. What if you could automate five tasks, combine four and eliminate two entirely?',
      'Choose three priorities. Schedule them. Postpone the rest.'
    ];
    const symbols=['◇','☕','◎','▤','✦','ϟ'];
    section(body,'01. Choose a personality');
    const choices=el(body,'div','','personality-grid');
    let selected=0;
    const buttons=prompts.map(([name],i)=>{
      const b=action(choices,'',()=>select(i),'personality-choice personality-'+i);
      el(b,'span',symbols[i],'personality-symbol');el(b,'strong',name);b.setAttribute('aria-pressed','false');return b;
    });
    section(body,'02. See the difference');
    const question=el(body,'div','','personality-question');
    el(question,'small','YOUR ORIGINAL QUESTION','eyebrow');
    el(question,'p','I have 14 tasks to finish tomorrow. What should I do?');
    const before=el(body,'div','','personality-before');
    el(before,'small','BEFORE — WITHOUT PERSONALITY PROMPT','eyebrow');
    el(before,'p','Start by making a list of your tasks. Prioritise them based on urgency and importance, allocate time for each task, take regular breaks and adjust your schedule as needed.');
    el(body,'p','↓  Apply personality prompt','personality-transition');
    const after=el(body,'div','','personality-after');after.setAttribute('aria-live','polite');
    section(body,'03. Make it yours');
    const tools=el(body,'div','','personality-tools');
    copy(tools,'Copy Personality Prompt',()=>prompts[selected][1]).classList.add('primary-action');
    const full=details(tools,'View personality prompt');
    const promptText=el(full,'p','','prompt');
    const guide=el(body,'div','','personality-guide');
    el(guide,'h3','Choose your AI assistant');
    const assistants=el(guide,'div','','personality-assistants');
    links.forEach(([name,url],i)=>{const a=link(assistants,'',url,'personality-assistant');el(a,'span',['GPT','C','M'][i],'assistant-monogram');el(a,'strong',name);el(a,'span','↗')});
    el(guide,'h4','How to use');
    const steps=el(guide,'ol');['Copy your chosen personality prompt.','Open your favourite AI assistant.','Paste the prompt into a new chat and start talking.'].forEach(t=>el(steps,'li',t));
    el(guide,'p','For ongoing use, add it to your personalisation settings where supported.','note');
    el(body,'p','Illustrative responses. Actual AI responses may vary.','note center');
    el(body,'p','✦ Same prompt. Different AI. Your choice. ✦','personality-footer');
    function select(i){
      selected=i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
      after.className='personality-after personality-accent-'+i;after.replaceChildren();
      el(after,'small','AFTER — WITH PERSONALITY PROMPT','eyebrow');
      el(after,'h3',symbols[i]+'  '+prompts[i][0]);el(after,'p',examples[i]);
      promptText.textContent=prompts[i][1];full.open=false;
    }
    select(0);return;
  }
  if(n===4){glossary(body);return}
  if(n===2){radar(body,links,prompts);return}
  if(n===5){calm(body,links,prompts);return}
  if(n===8){skillWorkshop(body,links);return}
  if(n===24){builder(body);return}
  if(n===12){quiz(body,preview);link(body,links[0][0]+' ↗',links[0][1]);return}
  if(n===13){cards(body,links,['Build formulas and scripts','Spreadsheets and reports · now BetterAnalyst','Analyze and visualize your data']);section(body,'Choose a spreadsheet prompt')}
  else if(n===3){agentWorkshop(body,links,prompts);return}
  else if(n===6){slideWorkshop(body,links,prompts);return}
  else if(n===7){settings(body);section(body,'Make it personal');cards(details(body,'Platform help centers'),links)}
  else if(n===9){
    el(body,'p','Pick one repeatable job. Copy a starter instruction, then adapt it to the tool and files you actually use.');
    for(const entry of [
      ['Email review','Keep my meaning and tone. Flag anything unclear, then suggest a cleaner draft without sending it.'],
      ['Document check','Compare the draft to my checklist. Flag missing items and quote where you found each issue.'],
      ['Critical thinking','Separate my assumptions from the evidence and give me one strong counterargument.'],
      ['Learning coach','Ask one question at a time. Explain mistakes and revisit the points I missed.'],
      ['Meeting notes','Using only the notes I give you, list decisions, actions, owners and deadlines. Mark missing details as unknown.'],
      ['One step at a time','Give me one small action I can do now. Wait before suggesting the next step.']
    ])prompt(body,entry);
    section(body,'Browse discovery resources');cards(body,links);
    el(body,'p','Review any third-party skill and its permissions before installing it.','note');
  }else if(n===10){
    el(body,'p','Start with a topic and an exam date. Ask for a learning plan, then practise with flashcards and knowledge checks.');cards(body,[['ChatGPT Study Mode','https://chatgpt.com/studymode'],...links],['Work through a question with guided explanations.','Study from your own source material.']);section(body,'Two quick study activities');
    prompt(body,['Five-minute recall','Give me five short questions based only on the notes below. Ask one at a time, wait for my answer, and point me to the relevant passage before moving on.']);
    prompt(body,['Make an error log','From the answers I got wrong below, make a short list of concepts I confused. Give me one new practice question for each and wait for my answers before showing solutions.']);
  }else if(n===11){
    el(body,'ol','','writing-steps').innerHTML='<li>Select two or three representative writing samples.</li><li>Paste the samples after the prompt below.</li><li>Test the resulting style guide on a fresh draft.</li>';
    section(body,'Try your style guide');
    prompt(body,['Test it on a fresh draft','Using the style guide below, rewrite my draft without changing its meaning or adding facts. Tell me which two style choices you copied and flag anything that still sounds unlike my samples.']);
  }else if(links.length)cards(body,links);
  prompts.forEach(p=>prompt(body,p));
  if(n===13)el(body,'p','Verify calculations against your source data. Remove confidential information before sharing a workbook.','note');
}
