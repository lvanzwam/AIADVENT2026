import {el, copy, details, link} from './ui.js';

const consolidated='https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/eng';
const amendment='https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng';
const milestones=[
  ['2025-02-02','2 Feb 2025','First bans and AI literacy duties'],
  ['2025-08-02','2 Aug 2025','General-purpose AI rules'],
  ['2026-07-27','27 Jul 2026','AI Omnibus enters into force'],
  ['2026-08-02','2 Aug 2026','Most provisions apply'],
  ['2026-12-02','2 Dec 2026','New bans and marking deadline'],
  ['2027-12-02','2 Dec 2027','Annex III high-risk uses'],
  ['2028-08-02','2 Aug 2028','High-risk product systems']
];
function disclosure(root,name,desc,icon){
  const box=details(root,'');
  const summary=box.querySelector('summary');
  el(summary,'span',icon,'round-icon').setAttribute('aria-hidden','true');
  const label=el(summary,'span');el(label,'b',name);el(label,'small',desc);
  return box;
}

export function radar(root,links,prompts){
  const briefing=el(root,'section','','briefing-paper');
  el(briefing,'h3','Your weekly monitoring prompt');
  el(briefing,'p',prompts[0][1],'prompt');
  copy(briefing,'Copy this briefing prompt',prompts[0][1]).classList.add('primary-action');
  el(briefing,'p','Paste it into ChatGPT Tasks or a supported Microsoft Copilot scheduler. Confirm Monday at 9 AM and your timezone.','note');

  const strip=el(root,'section','','radar-timeline');
  el(strip,'h3','When do EU AI Act rules apply?');
  el(strip,'p','Seven milestones for one EU law. Some duties started in 2025. Others have separate start dates for specific AI systems.');
  const line=el(strip,'ol');
  for(const [iso,date,meaning] of milestones){
    const reached=new Date()>=new Date(iso+'T00:00:00');
    const item=el(line,'li','',reached?'reached':'upcoming');
    const time=el(item,'time',date);time.dateTime=iso;el(item,'span',meaning);
  }
  const key=details(strip,'What each date means · legal sources');
  const provisions=[
    ['AI Act, Art. 113(a)','The first prohibited practices and AI literacy duties began.',consolidated],
    ['AI Act, Art. 113(b)','Governance and general-purpose AI model rules began, subject to transition periods.',consolidated],
    ['AI Omnibus, Art. 4','The amending regulation entered into force three days after publication on 24 July. It revised the rollout.',amendment],
    ['AI Act, Art. 113','General application date, including transparency duties under Article 50, subject to exceptions.',consolidated],
    ['AI Act, Arts. 111(4) and 113(a)','Additional prohibitions apply, including certain systems for creating non-consensual intimate material. A separate transition for marking outputs of qualifying existing systems also ends.',consolidated],
    ['AI Act, Art. 113(c)(i)','High-risk requirements start for Annex III uses, such as certain hiring systems.',consolidated],
    ['AI Act, Art. 113(c)(ii)','High-risk requirements start for qualifying AI in products covered by Annex I.',consolidated]
  ];
  provisions.forEach(([article,why,url],i)=>{
    const row=el(key,'p');el(row,'strong',milestones[i][1]+' · ');el(row,'span',why+' ');link(row,article,url);
  });
  link(strip,'Source: EUR-Lex · consolidated AI Act, Article 113 ↗',consolidated);
  const regs=disclosure(root,'Key regulations','Four European laws and what they cover','§');
  const laws=el(regs,'ul','','law-list');
  for(const [name,url,desc] of [[links[0][0],consolidated,'Risk-based obligations for AI.'],['Digital Omnibus on AI',amendment,'Amends the AI Act and its implementation dates.'],[...links[1],'Personal data and privacy rights.'],[...links[3],'Cybersecurity duties under a directive implemented nationally.']]){
    const li=el(laws,'li');link(li,name,url);el(li,'span',desc);
  }
  const sources=disclosure(root,'Trusted resources','Ten sources for policy, privacy and safety','▤');
  const groups={
    'Regulation & policy':[links[4],['European AI Office','https://digital-strategy.ec.europa.eu/en/policies/ai-office'],['EUR-Lex','https://eur-lex.europa.eu/'],links[5]],
    Privacy:[links[6],['Dutch Data Protection Authority','https://autoriteitpersoonsgegevens.nl/']],
    Safety:[['NIST AI Resource Center','https://airc.nist.gov/'],links[7],['OECD AI Incidents Monitor','https://oecd.ai/en/incidents'],links[8]]
  };
  const columns=el(sources,'div','','source-columns');
  for(const [name,items] of Object.entries(groups)){
    const col=el(columns,'section');el(col,'h4',name);
    for(const [title,url] of items)link(col,title,url);
  }
  const background=disclosure(root,'Details & background','Scheduling help and legal sources','◷');
  el(background,'p','Check the assistant’s schedule confirmation and notification settings. The calendar provides the prompt. Your assistant runs the briefing.');
  const docs=el(background,'div','','source-links');
  for(const [name,url] of [['ChatGPT scheduling','https://help.openai.com/en/articles/10291617'],['Microsoft Copilot scheduling','https://support.microsoft.com/en-us/microsoft-365-copilot/schedule-your-most-used-copilot-prompts'],['Original AI Act',links[0][1]],['Article 113 and amendments',consolidated],links[2]])link(docs,name,url);
  el(background,'p','Dates checked against EUR-Lex on 30 November 2026. Individual obligations have exceptions and transitional provisions. For educational use.','note');
}
