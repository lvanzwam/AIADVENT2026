import {el, action, cards, copy, details, link, prompt} from './ui.js';

function switcher(root, names, display){
  const row=el(root,'div','','work-switch');
  const panel=el(root,'section','','work-panel');
  const choices=names.map((name,i)=>action(row,name,()=>select(i)));
  function select(index){
    choices.forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
    panel.replaceChildren();
    display(panel,index);
  }
  select(0);
}

export function agentWorkshop(root,links,prompts){
  switcher(root,['What is an agent?','What’s inside?','Build one'],(panel,index)=>{
    if(index===0){
      el(panel,'h3','From a request to a calendar invitation');
      el(panel,'p','An AI agent follows instructions, chooses a next step and uses connected tools to get a job done.');
      el(panel,'blockquote','“Find 30 minutes for Mina and Sam next week.”');
      const path=el(panel,'ol','','recipe');
      for(const step of ['Understand the job: ask for the people, time window and timezone.','Use a connected Outlook account to check when everyone is free.','Suggest a time. Show the invitation and ask before sending it.'])el(path,'li',step);
      el(panel,'p','Instructions describe the job. The Outlook connection gives the agent access to the signed-in user’s calendar.','agent-example');
    }else if(index===1){
      el(panel,'h3','What goes into a meeting agent?');
      const grid=el(panel,'div','','anatomy');
      for(const [name,text] of [['Instructions','Find a shared time and ask before booking.'],['Model','Interprets the request and identifies missing details.'],['Tools & access','Outlook actions check availability and create an event with the user’s permission.']]){
        const card=el(grid,'article');el(card,'h4',name);el(card,'p',text);
      }
      el(panel,'p','Knowledge can supply working hours. Session state keeps track of the proposed slot. A confirmation step protects the final booking.');
      el(panel,'h3','What is a harness?');
      el(panel,'p','It is the runtime that coordinates the model, tools and steps. In Copilot Studio you can choose how much of the route you define.');
      const list=el(panel,'dl','','harness-list');
      for(const [name,text] of [['Standard','You define the sequence: ask for attendees, check availability, confirm, then book. Use this for the walkthrough.'],['Microsoft Copilot harness','Earlier guidance calls this the GitHub Copilot harness. It can plan multiple steps and adapt when a slot is unavailable. It runs in Copilot Studio; a GitHub repository is unnecessary.'],['Customer Conversation','Designed for customer support across chat and voice, including handoff to a person.']]){
        el(list,'dt',name);el(list,'dd',text);
      }
      link(panel,'Microsoft Learn · compare harnesses ↗','https://learn.microsoft.com/microsoft-copilot-studio/harnesses-overview');
    }else{
      const wrap=el(panel,'section','','christmas-build');
      const style=el(wrap,'style');style.textContent=`
      .christmas-build{color:#254737;--pine:#244737;--berry:#782f3b}
      .christmas-build .cb-intro{padding:18px 20px;background:linear-gradient(120deg,#19392c,#305342);color:#fff3db;border:1px solid #c9a367;border-radius:12px}
      .christmas-build .cb-intro h3{color:#fff3db;margin:4px 0 8px;font-size:clamp(1.45rem,3vw,2rem)}.christmas-build .cb-intro p{margin:0;color:#efe0bf}.christmas-build .cb-star{color:#edce8f;letter-spacing:.3em}
      .christmas-build .cb-notice{margin:14px 0;padding:12px 15px;border-left:3px solid #bd9550;background:#f4ead5;border-radius:6px;font-size:.9rem}
      .christmas-build details.cb-step{padding:0!important;margin:10px 0;border:1px solid #d6bc8b;border-radius:12px;background:#fffaf0;overflow:hidden;box-shadow:0 3px 8px #513b1710}
      .christmas-build details.cb-step>summary{list-style:none;display:flex;align-items:center;gap:12px;padding:13px 15px;background:linear-gradient(110deg,#fff8e9,#f7efdf);cursor:pointer;font-weight:400}.christmas-build details.cb-step>summary::-webkit-details-marker{display:none}
      .christmas-build .cb-num{display:grid;place-items:center;flex:0 0 42px;height:42px;border-radius:8px;color:#ffe5a7;background:var(--pine);border:1px solid #c4a164;font:600 1.15rem Georgia,serif;box-shadow:inset 0 0 0 2px #ffffff12}.christmas-build .cb-step:nth-of-type(even) .cb-num{background:var(--berry)}
      .christmas-build .cb-label{flex:1;min-width:0}.christmas-build .cb-label strong{display:block;color:#244737;font-size:1.04rem}.christmas-build .cb-label small{display:block;color:#6b6656;font-size:.83rem;margin-top:3px}.christmas-build .cb-arrow{color:#997331;font-size:1.2rem;transition:transform .2s}.christmas-build details[open]>.cb-head .cb-arrow{transform:rotate(180deg)}
      .christmas-build .cb-body{padding:14px 18px 18px;border-top:1px solid #e3d2ad;animation:cb-reveal .23s ease-out}.christmas-build .cb-body h4{color:#244737;margin:14px 0 6px;font-size:.97rem}
      .christmas-build .cb-path{padding:10px 12px;border-radius:7px;background:#e8eddf;color:#244737;font-weight:600;overflow-wrap:anywhere;font-size:.9rem;margin:6px 0 12px}
      .christmas-build .cb-field,.christmas-build .cb-tool{border:1px solid #d7c6a3;background:#fffdf7;border-radius:8px;padding:10px 12px;margin:6px 0 10px;overflow-wrap:anywhere}.christmas-build .cb-tool{border-left:4px solid #315e9d}.christmas-build .cb-tool small{display:block;color:#5d645e}
      .christmas-build .cb-instructions{margin:12px 0;background:#f5eddb;border:1px solid #dfcba2;border-radius:8px;padding:12px}.christmas-build .cb-instructions details{background:#fffaf0;margin:6px 0 10px}.christmas-build .cb-instructions pre{font:inherit;font-size:.88rem;white-space:pre-wrap;overflow-wrap:anywhere;margin:0}
      .christmas-build button,.christmas-build .cb-link{display:inline-block;background:#244737;color:#fff4db;border-radius:7px;border:1px solid #b8944d;padding:9px 13px;text-decoration:none;font-size:.88rem;font-weight:600;margin:5px 0}
      .christmas-build .cb-table{width:100%;border-collapse:collapse;font-size:.86rem;table-layout:fixed;margin:8px 0 12px}.christmas-build .cb-table th,.christmas-build .cb-table td{border-bottom:1px solid #e4d7bc;padding:8px;text-align:left;vertical-align:top;overflow-wrap:anywhere}.christmas-build .cb-table th{background:#e8eddf;color:#244737}.christmas-build .cb-table tr:nth-child(even){background:#faf2e2}
      .christmas-build .cb-flow{display:grid;gap:5px;max-width:420px;margin:14px auto;text-align:center}.christmas-build .cb-node{background:#e6ecdf;border:1px solid #aebd9f;border-radius:8px;padding:8px;font-size:.88rem}.christmas-build .cb-node.confirm{background:#f4e3bf;border-color:#c5a263}.christmas-build .cb-branch{display:grid;grid-template-columns:1fr 1fr;gap:8px}.christmas-build .cb-node.yes{background:#244737;color:#fff2d6}.christmas-build .cb-node.no{background:#f3e0df;color:#782f3b;border-color:#c5a39b}.christmas-build .cb-flow small{color:#9b773b}.christmas-build .cb-footer{text-align:center;color:#ad8749;letter-spacing:.2em;margin:12px 0 0}
      @keyframes cb-reveal{from{opacity:0;transform:translateY(-3px)}to{opacity:1;transform:translateY(0)}}@media(prefers-reduced-motion:reduce){.christmas-build .cb-body{animation:none}.christmas-build .cb-arrow{transition:none}}@media(max-width:500px){.christmas-build .cb-body{padding:12px}.christmas-build details.cb-step>summary{padding:10px;gap:8px}.christmas-build .cb-num{flex-basis:35px;height:35px}.christmas-build .cb-table{font-size:.8rem}.christmas-build .cb-table td,.christmas-build .cb-table th{padding:6px}}
      `;
      const intro=el(wrap,'header','','cb-intro');el(intro,'div','✧  ✦  ✧','cb-star');el(intro,'h3','Let’s build a Meeting Assistant');el(intro,'p','An AI agent that checks Outlook availability, suggests meeting times and creates invitations with your approval.');
      const notice=el(wrap,'aside','','cb-notice');el(notice,'strong','Before you start: ');el(notice,'span','You need access to Copilot Studio, a Microsoft 365 work account and permission to use the Outlook connector.');
      const instructions=`You are a Meeting Assistant. Help users find a suitable meeting time and create a calendar invitation.

1. Collect the meeting subject, attendee email addresses, duration, preferred dates and time zone.
2. Use Find meeting times (V2) to suggest available slots.
3. Ask the user to select a time and confirm all meeting details.
4. Use Create event (V4) only after explicit confirmation.
5. Confirm success only after Outlook returns a successful result.

Never invent availability or book a meeting without permission. If a tool fails, explain the issue without creating duplicate events.`;
      const titles=['Create your agent','Connect Outlook','Add the booking tool','Build the conversation flow','Test your agent'];
      const descriptions=['Create and configure your assistant','Find available meeting times','Create calendar invitations','Connect instructions and tools','Check everything before publishing'];
      function path(p,t){el(p,'h4','Where to go');el(p,'div',t,'cb-path')}
      function field(p,name,value){el(p,'h4',name);el(p,'div',value,'cb-field')}
      function tool(p,name){const t=el(p,'div','','cb-tool');el(t,'strong',name);el(t,'small','Office 365 Outlook')}
      function table(p,headers,rows){const t=el(p,'table','','cb-table'),tr=el(el(t,'thead'),'tr');headers.forEach(h=>{const th=el(tr,'th',h);th.scope='col'});const body=el(t,'tbody');rows.forEach(row=>{const r=el(body,'tr');row.forEach(v=>el(r,'td',v))})}
      titles.forEach((title,i)=>{
        const d=el(wrap,'details','','cb-step'),summary=el(d,'summary','','cb-head');el(summary,'span',String(i+1).padStart(2,'0'),'cb-num');const label=el(summary,'span','','cb-label');el(label,'strong',title);el(label,'small',descriptions[i]);el(summary,'span','⌄','cb-arrow').setAttribute('aria-hidden','true');
        const p=el(d,'div','','cb-body');
        if(i===0){
          link(p,'Open Copilot Studio ↗','https://copilotstudio.microsoft.com/','cb-link');path(p,'Home → Other ways to build → Standard harness');el(p,'p','In the standard experience, open Agents and select Create blank agent.');
          field(p,'Agent name','Meeting Assistant');field(p,'Description','Helps employees find available meeting times and schedule meetings in Outlook.');el(p,'p','Select Create. Open Overview → Instructions → Edit.');
          const box=el(p,'section','','cb-instructions');el(box,'strong','Ready-to-use agent instructions');const reveal=details(box,'View full instructions');el(reveal,'pre',instructions);copy(box,'Copy agent instructions',instructions);el(p,'p','Paste the instructions and save.');
        }else if(i===1){
          path(p,'Tools → Add a tool → Connector → Office 365 Outlook');el(p,'p','Search for and select:');tool(p,'Find meeting times (V2)');el(p,'p','Connect your work account and select Add and configure.');el(p,'h4','Configure the inputs');
          table(p,['Input','Suggested value'],[['Required attendees','Email addresses from user'],['Meeting duration','Duration in minutes'],['Start time','Search period start'],['End time','Search period end'],['Max Candidates','3'],['Activity Domain','Work']]);el(p,'p','Set the authentication to End user. Configure the output so the agent can read the suggested meeting times and handle an empty result.');
        }else if(i===2){
          path(p,'Tools → Add a tool → Connector → Office 365 Outlook');tool(p,'Create event (V4)');el(p,'p','Select Add and configure.');table(p,['Input','Suggested value'],[['Calendar id','User’s calendar'],['Subject','Meeting title'],['Start time','Confirmed start'],['End time','Confirmed end'],['Time zone','Confirmed time zone'],['Required attendees','Confirmed email addresses']]);el(p,'h4','Additional details');table(p,['Setting','Suggested value'],[['Authentication','End user'],['Ask the end user before running','Yes (where available)'],['Allow dynamic tool selection','No — call from topic (where available)']]);
        }else if(i===3){
          path(p,'Topics → New topic → From blank');el(p,'p','Name the topic Schedule a meeting. Configure a trigger for meeting requests. Use the + button to add question, tool and condition nodes.');
          const flow=el(p,'div','','cb-flow');['Trigger: Schedule a meeting','Ask for meeting details','Find meeting times (V2)','Show a selected available slot and ask for confirmation'].forEach((v,j)=>{if(j)el(flow,'small','↓');el(flow,'div',v,'cb-node'+(j===3?' confirm':''))});const branch=el(flow,'div','','cb-branch');const yes=el(branch,'div'),no=el(branch,'div');el(yes,'small','Yes ↓');el(yes,'div','Create event (V4)','cb-node yes');el(yes,'small','↓');el(yes,'div','Report tool result','cb-node');el(no,'small','No ↓');el(no,'div','Cancel booking','cb-node no');el(p,'p','Map the collected variables to each tool’s inputs. If no meeting times are returned, ask for a different date range. Only call the booking tool after approval.');
        }else{
          el(p,'p','Open the Test your agent panel in Copilot Studio.');const sample='Find a 30-minute meeting with my colleague next week during working hours.';const b=el(p,'div','','cb-instructions');el(b,'strong','Try this prompt');el(b,'p',sample);copy(b,'Copy test prompt',sample);table(p,['Test','Expected result'],[['Normal request','Suggests available times'],['Missing email address','Asks for clarification'],['No availability','Suggests another period'],['User declines','No event created'],['User confirms','Creates one event']]);el(p,'p','Use test calendars and check the actual Outlook results before publishing.');
        }
      });
      const basic=el(wrap,'aside','','cb-notice');el(basic,'strong','Basic setup only. ');el(basic,'span','This is an introductory example, not a production-ready solution. Each tool requires individual configuration, input validation, authentication, permissions, output mapping and error handling. Exact labels and available settings may vary by environment.');el(wrap,'div','✧ ─── ✦ ─── ✧','cb-footer');
      const more=details(panel,'Other platforms and blank planning template');cards(more,links);prompt(more,prompts[0]);
    }
  });
  const d=details(root,'Beginner courses and videos');cards(d,[
    ['OpenAI Academy','https://academy.openai.com/en/public/clubs/india-gkubq/videos/how-to-automate-tasks-with-custom-gpts-2025-06-04'],
    ['Microsoft Learn','https://learn.microsoft.com/en-us/training/modules/create-copilots-copilot-studio/'],
    ['Google Skills','https://www.skills.google/course_templates/1769']
  ],['Custom GPTs · 7 min 24 sec','Your first Copilot Studio agent · 39 min','Introduction to agents · 10 min']);
}

export function slideWorkshop(root,links,prompts){
  const choices=['Start with an idea','Use a report','Improve a deck'];
  const examples=[
    ['A topic and an audience','A 10-slide outline with one message per slide and speaker notes.','Team onboarding','From first login to first project'],
    ['An existing report','An executive deck covering findings, evidence and next decisions.','Quarterly review','One decision for the leadership team'],
    ['Your current slides','Slide-by-slide suggestions for clearer headlines, visuals and flow.','Slide review','Give each slide one clear message']
  ];
  switcher(root,choices,(panel,i)=>{
    const [input,output,label,heading]=examples[i];
    const sample=el(panel,'div','','slide-sample');el(sample,'small',label+' · example slide');el(sample,'strong',heading);
    el(panel,'p','Bring: '+input+'.');el(panel,'p','Take away: '+output);prompt(panel,prompts[i]);
  });
  cards(details(root,'Choose a slide tool'),links,['Draft a narrative deck','Design and arrange slides','Build a structured deck']);
}

const emailSkill='---\nname: email-review\ndescription: Review an email draft before sending it.\n---\nIdentify the recipient and requested action. Flag any unclear deadline. Return one revised draft and one question if information is missing. Preserve the facts.';
export function skillWorkshop(root,links){
  el(root,'p','A skill is a saved recipe for a task you repeat. It tells an assistant what to check and what to deliver.');
  const sample=el(root,'div','','skill-sample');el(sample,'small','Example · Email review');el(sample,'strong','Draft email → Check the ask and deadline → Clearer reply');
  switcher(root,['Claude Code','Codex','GitHub Copilot','Microsoft 365'],(panel,i)=>{
    const entries=[
      ['.claude/skills/email-review/SKILL.md','In your project, save this file at the path below. In Claude Code, type /email-review and add a draft.','https://code.claude.com/docs/en/skills'],
      ['.agents/skills/email-review/SKILL.md','Save the file in your project. Ask Codex to use the email-review skill on your draft.',links[1][1]],
      ['.github/skills/email-review/SKILL.md','Save the file in your repository. In Copilot CLI, ask for a review of your draft using email-review.','https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills'],
      ['New agent → Configure → Instructions','In Microsoft 365 Copilot Agent Builder, paste the review instructions and test them on a draft.','https://learn.microsoft.com/microsoft-365/copilot/extensibility/agent-builder-build-agents']
    ];const [where,how,url]=entries[i];
    el(panel,'code',where,'path');el(panel,'p',how);
    const value=i===3?emailSkill.split('---\n').at(-1):emailSkill;
    const d=details(panel,i===3?'See the agent instructions':'See the skill file');el(d,'pre',value);copy(panel,i===3?'Copy instructions':'Copy skill file',value);link(panel,'Official setup guide ↗',url);
  });
  const d=details(root,'More uses and skill libraries');el(d,'p','Use the same pattern for turning meeting notes into action items or checking a report against your team’s checklist. Review the instructions and permissions of third-party skills before installing.');
  cards(d,links);
}
