import {agentWorkshop,slideWorkshop,skillWorkshop} from './workshop.js';
import {el,action,link,cards,details,prompt,section,copy} from './ui.js';
import {settings} from './settings.js';
import {builder} from './builder.js';
import {radar} from './radar.js';
import {quiz} from './quiz.js';

const subtitles={
  1:'A little digital companion with a big personality.',13:'Three spreadsheet tools and three prompts for the work already on your desk.',14:'Same AI. Different personality.',
  2:'Your weekly briefing on AI laws, safety and deadlines.',3:'Give a meeting assistant its instructions, calendar tools and permissions.',
  4:'Turn over a card to see what the term means in practice.',5:'A response style that helps you take one manageable step.',
  6:'Turn a report, a rough idea or an existing deck into a clearer presentation.',
  7:'Personalize your AI, get better answers and make it work the way you do.',
  8:'Teach once. Reuse anytime.',9:'Find a repeatable task worth turning into a skill.',
  10:'Build a study session around one question at a time.',11:'Turn a few writing samples into reusable instructions.',
  12:'Real AI stories. Unexpected answers.',15:'Your interests. Your stories. Your very own edition.',24:'Create a tailored prompt for your next task.'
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
export function renderGift(root,modal,n,data,{preview}){
  modal.className='day-'+n;root.replaceChildren();
  const head=el(root,'header','','gift-head');el(head,'small','December '+String(n).padStart(2,'0')+'   ✦   2026','eyebrow');
  const title=el(head,'h2',n===5?'ADHD-Friendly AI':data?.[0]||'A gift in the making');title.id='gift-title';
  if(subtitles[n])el(head,'p',subtitles[n],'subtitle');
  const body=el(root,'div','','gift-body');
  if(!data){el(body,'p','This gift is still being prepared. Return to this door for its reveal.');return}
  const [,links,prompts]=data;
  if(n===1){
    const preview=el(body,'div','','cards');
    for(const [icon,name] of [['🐉','Pixel dragon'],['🐈','Playful cat'],['🦊','Cozy fox']]){const c=el(preview,'div','','resource');el(c,'span',icon).style.fontSize='3rem';el(c,'strong',name)}
    el(body,'p','Interactive AI Pet · No coding · Works offline');
    section(body,'How it works');
    const steps=el(body,'ol');['Copy the magic prompt and open ChatGPT.','Answer five questions to personalize your pet.','Save the generated HTML file and open it in your browser.'].forEach(t=>el(steps,'li',t));
    const d=details(body,'The Magic Prompt');el(d,'p',prompts[0][1],'prompt');copy(body,'Copy Prompt',prompts[0][1]);cards(body,links);
    el(body,'p','The demo runs locally with scripted reactions, not live AI. Keep the tab open for reminders.','note');return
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
    el(body,'p','Try one prompt in a new chat, or add it to your personalization instructions.');
    const row=el(body,'div','','reply-pair');
    const examples=['What evidence supports that assumption? Here is a counterargument worth considering.','An ambitious plan. Your calendar, however, may have a few objections.'];
    prompts.forEach(([name,value],i)=>{const c=el(row,'section');el(c,'h3',name);el(c,'p',i===0?'Challenges assumptions and avoids automatic agreement.':'Thoughtful, direct conversation with a little wit.');copy(c,'Copy Prompt',value);el(details(c,'View prompt'),'p',value,'prompt');el(details(c,'View example'),'p',examples[i])});
    cards(body,links);el(body,'p','Illustrative examples. Original community attribution has not been independently verified.','note');return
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
    const shelf=el(body,'div','','shelf');['Professional email review','Document quality checker','Critical thinking','Learning coach','Meeting notes','ADHD-friendly assistance'].forEach(s=>el(shelf,'div',s));
    el(body,'p','These are the six planned shelves. Individual skills and licenses are awaiting review.');section(body,'Browse discovery resources');cards(body,links);
  }else if(n===10){
    el(body,'p','Start with a topic and an exam date. Ask for a learning plan, then practise with flashcards and knowledge checks.');cards(body,[['ChatGPT Study Mode','https://chatgpt.com/studymode'],...links],['Work through a question with guided explanations.','Study from your own source material.']);el(body,'p','The learning coach is ready to copy. Additional study activities are in preparation.','note');
  }else if(n===11){
    el(body,'ol','','writing-steps').innerHTML='<li>Select two or three representative writing samples.</li><li>Paste the samples after the prompt below.</li><li>Test the resulting style guide on a fresh draft.</li>';
    el(body,'p','The style-guide prompt is ready to use. Further examples are in preparation.','note');
  }else if(links.length)cards(body,links);
  prompts.forEach(p=>prompt(body,p));
  if(n===13)el(body,'p','Verify calculations against your source data. Remove confidential information before sharing a workbook.','note');
}
