import {el,action,copy,link,details} from './ui.js';
const examples=[
['Email','Write a professional email.','Write a polite follow-up email to a supplier requesting an overdue invoice. Maximum 80 words. No unnecessary introductions.','Audience, purpose, tone and length.'],
['Research','Tell me everything about AI.','Explain three practical applications of AI in HR operations. Include limitations and reliable sources.','Scope, evidence and relevance.'],
['Excel','Help me with Excel.','Create an Excel 365 formula that identifies duplicate employee IDs in column A. Explain how to apply it.','Version, data location and expected result.'],
['Documents','Check this document.','Review this document for inconsistencies, missing information and unclear wording. Return findings in a table. Do not rewrite the document.','Review criteria, format and boundaries.']];
const hacks=[
['Give an example','Show the desired result rather than describing every detail.','Use the example below as a reference for structure, tone and level of detail.'],
['Edit only what changed','Avoid regenerating an entire document for a small correction.','Revise only the selected paragraph. Keep everything else unchanged.'],
['Separate instructions from data','Use clear labels and delimiters.','TASK: Summarise the text.\nOUTPUT: Five key points.\nSOURCE TEXT:\n---\n[Insert text]\n---'],
['Set boundaries','Prevent unwanted work and unsupported guesses.','Do not invent missing information. Flag uncertainty.'],
['Match the model to the task','Use a fast model for simple tasks and deeper reasoning for complex problems.','']];
const resources=[["OpenAI Tokenizer","Discover how AI breaks your text into tokens.","https://platform.openai.com/tokenizer"],["Promptrace","Check your prompt quality and identify missing instructions.","https://promptrace.ai/"],["Prompt Maker Studio","Compare prompt versions and create reusable templates.","https://neadlab.com/tools"],["Cuelara","Debug unclear or ineffective prompts.","https://cuelara.com/"],["CraftPrompts","Explore model-specific prompt builders for text, images and video.","https://craftprompts.io/"]];
export function builder(root){
 const wrap=el(root,'div','','finale-guide');
 const hero=el(wrap,'div','','finale-hero');el(hero,'div','✦  ❄  ✦','finale-stars');el(hero,'small','THE CHRISTMAS SPECIAL');el(hero,'h3','Think smarter.\nPrompt better.');el(hero,'p','A little less guessing. A lot more clarity.');el(hero,'div','✧ ───── ✦ ───── ✧','finale-stars');
 const nav=el(wrap,'nav','','finale-nav');
 const sections=[], navButtons=[];
 function activate(i){sections.forEach((p,j)=>p.hidden=j!==i);navButtons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));}
 ['Compare','Save tokens','5 hacks','Resources'].forEach((t,i)=>navButtons.push(action(nav,t,()=>activate(i))));
 function panel(n,title){const p=el(wrap,'section','','finale-panel');sections.push(p);el(p,'small','✦  '+n+'  /  CHRISTMAS CHEAT SHEET','finale-kicker');el(p,'h3',title);return p;}
 const a=panel('01','Better prompts, better results');const tabs=el(a,'div','','finale-tabs');const compare=el(a,'div','','finale-compare');let selected=0;
 const buttons=examples.map((e,i)=>action(tabs,e[0],()=>show(i)));
 function show(i){selected=i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));compare.replaceChildren();const e=examples[i];for(const [label,value,cls] of [['WEAK PROMPT',e[1],'weak'],['SMART PROMPT',e[2],'smart']]){const c=el(compare,'div','','finale-example '+cls);el(c,'small',label);el(c,'p',value);if(cls==='smart')copy(c,'Copy example',value);}el(compare,'p','What changed: '+e[3],'note');}show(0);
 const b=panel('02','Stop wasting tokens');el(b,'p','Same task, different answer lengths.');for(const [label,v] of [['Unnecessarily long',2000],['Structured',800],['Focused',200]]){const r=el(b,'div','','finale-meter');el(r,'span',label+' · '+v.toLocaleString('en-US')+' tokens');const track=el(r,'div','','finale-track');const fill=el(track,'i');fill.style.width=(v/20)+'%';}
 el(b,'p','Illustrative output lengths, not measured usage. A longer input may reduce repeated requests. Tokens, subscription limits and credits are different; costs depend on the provider and model.','note');link(b,'Check your own text with the tokenizer ↗',resources[0][2]);
 const c=panel('03','Five prompting hacks');hacks.forEach(([name,desc,p],i)=>{const card=el(c,p?'details':'div','','finale-hack');const row=el(card,p?'summary':'div','','finale-hack-row');el(row,'small',String(i+1).padStart(2,'0'));const info=el(row,'div','','finale-hack-info');el(info,'h4',name);el(info,'p',desc);if(p){const d=el(card,'div','','finale-hack-content');el(d,'small','Try this instruction');el(d,'p',p,'prompt');copy(d,'Copy hack',p);}});
 const d=panel('04','Your prompting toolkit');resources.forEach(([name,desc,url])=>{const r=link(d,'',url,'finale-resource');el(r,'strong',name+' ↗');el(r,'span',desc);});
 activate(0);
 const sheet=['THE ART OF PROMPTING — CHRISTMAS SPECIAL',...examples.map(e=>e[0]+'\nWeak: '+e[1]+'\nSmart: '+e[2]+'\nWhy: '+e[3]),...hacks.map(h=>h.join('\n')),...resources.map(r=>r.join('\n'))].join('\n\n');
 action(wrap,'Save Prompting Cheat Sheet',()=>{const url=URL.createObjectURL(new Blob([sheet],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='Christmas-Prompting-Cheat-Sheet.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);},'finale-save');
 el(wrap,'p','✦ Merry Christmas & happy prompting! ✦','finale-footer');
}
