import {el,action,link,copy,details} from './ui.js';
const example='Use clear, professional language. Keep answers concise and structured. Separate facts from assumptions. Ask clarifying questions when necessary. Avoid unnecessary repetition.';
const help='https://help.openai.com/en/articles/',ms='https://support.microsoft.com/en-us/microsoft-365-copilot/';
const features=[
 [
  ['Custom Instructions','Set preferences once for future conversations.','Settings|Personalization|Custom Instructions',example,help+'8096356','On iOS and Android, open Settings and choose Customize ChatGPT. Available on all plans.'],
  ['Memory','Review what ChatGPT remembers between chats.','Settings|Personalization|Memory','Remember that I prefer metric units.',help+'8590148','Controls vary by plan and workspace.'],
  ['Personality','Choose a default voice for everyday answers.','Settings|Personalization|Base style and tone','Choose Professional for a work-focused style.',help+'11899719','On mobile, open your profile and select Personalization.'],
  ['Projects','Keep related files and conversations together.','Sidebar|New project|Name your project','Collect the brief and drafts for one presentation.',help+'10169521','File limits and sharing controls vary by plan.'],
  ['Temporary Chat','Start a conversation that stays out of your history.','New chat|Temporary chat|Choose personalization if offered','Use a fresh chat for a one-off brainstorm.',help+'8914046','On mobile, choose the personalization option before sending your first message.'],
  ['Scheduled Tasks','Give a supported assistant a recurring assignment.','Sidebar|Scheduled|New task|Choose schedule','Every Monday at 9 AM, give me a planning checklist.',help+'10291617','Scheduling availability depends on your plan. Check the timezone in the confirmation.']
 ],[
  ['Custom Instructions','Tailor responses to your working style.','Settings and more|Chat settings|Personalization|Custom instructions',example,ms+'customize-how-microsoft-365-copilot-responds-to-you','Use your Microsoft 365 work account.'],
  ['Memory','Give future conversations a useful preference.','Copilot Chat|Ask Copilot to remember|Confirm if prompted','Remember that my weekly update should fit on one page.',ms+'manage-copilot-memory-in-microsoft-365-copilot','Your organization can manage access to memory.'],
  ['Notebooks','Collect a focused set of sources for a project.','Microsoft Copilot app|Notebooks or Workspaces|Add references','Summarize decisions from the files in this notebook.',ms+'get-started-with-microsoft-365-copilot-notebooks','Requires an eligible Copilot or Copilot Chat license. Workspaces may appear in the app launcher.'],
  ['Agents','Build a reusable assistant around a specific task.','Microsoft 365 Copilot|New agent|Configure','Create an assistant that drafts event briefs from a template.','https://learn.microsoft.com/microsoft-365/copilot/extensibility/agent-builder-build-agents','Creation and sharing depend on licensing and administrator settings.'],
  ['Scheduled Prompts','Repeat a useful prompt on a schedule.','Copilot Chat|Hover over your prompt|Schedule this|Set frequency and save','Every Friday afternoon, draft a weekly review.',ms+'schedule-your-most-used-copilot-prompts','Licensed web and desktop experience. Scheduled prompts are becoming scheduled tasks in Task Hub.']
 ]];
const officialScreens = {
  'Temporary Chat':'https://images.ctfassets.net/j22is2dtoxu1/lbas_img_38oz1-5ExorimXIEN2XluUQn_luU-7O6oHaVlnfiHgc/9fd5436ec242f1990e57d324cf51322b/lbas_img_38oz1-5ExorimXIEN2XluUQn_luU-7O6oHaVlnfiHgc.png',
  'Scheduled Tasks':'https://images.ctfassets.net/j22is2dtoxu1/lbas_img_41AnGQaSirDy5x8f76sGSND5T-LAdeLF99fO_DDf9a4/7297d7c380da8809131ec597205ff4ab/lbas_img_41AnGQaSirDy5x8f76sGSND5T-LAdeLF99fO_DDf9a4.png'
};
export function settings(root){
  const tabs=el(root,'div','','tabs'), guide=el(root,'div','','guide');
  const buttons=['ChatGPT','Microsoft 365 Copilot'].map((name,i)=>action(tabs,name,()=>draw(i)));
  function draw(platform){
    root.closest('dialog').classList.toggle('copilot',Boolean(platform));buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===platform));
    guide.replaceChildren();let menu=el(guide,'div','','feature-list'),page=el(guide,'section','','feature-panel');
    const entries=features[platform],selectors=entries.map(([name],i)=>action(menu,name,()=>feature(i)));
    function feature(i){
      selectors.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));page.replaceChildren();
      const [name,why,path,eg,url,note]=entries[i];
      el(page,'h3',name);el(page,'p',why);el(page,'small','Navigation illustration','eyebrow');
      const steps=el(page,'ol','','steps');path.split('|').forEach(t=>el(steps,'li',t));
      link(page, platform?'Open Microsoft 365 Copilot ↗':'Open ChatGPT ↗',platform?'https://m365.cloud.microsoft/chat':'https://chatgpt.com/');
      el(page,'blockquote',eg);copy(page,'Copy example',eg);el(page,'p',note,'note');link(page,'Official feature guide ↗',url);
      if(officialScreens[name]){
        const shot=details(page,'See the real ChatGPT screen');
        shot.ontoggle=()=>{
          if(!shot.open || shot.querySelector('img'))return;
          const img=el(shot,'img');img.className='official-screen';img.alt='OpenAI Help Center screenshot of '+name;img.referrerPolicy='no-referrer';img.src=officialScreens[name];
          img.onerror=()=>img.remove();
          link(shot,'View at original size ↗',officialScreens[name]);
        };
      }
    }feature(0);
  }draw(0);
}
