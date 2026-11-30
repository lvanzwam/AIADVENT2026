import {el, action, copy, link} from './ui.js';
import {templates} from './templates.js';

export function builder(root){
  const grid=el(root,'div','','template-grid');
  const workspace=el(root,'section','','template-workspace');
  const title=el(workspace,'h3');
  const form=el(workspace,'form','','template-fields');
  const example=action(workspace,'Try an example',fillExample,'example-button');
  const label=el(workspace,'label','Live prompt preview','entry');
  const output=el(label,'textarea');output.rows=12;
  const status=el(workspace,'p','Edit the preview directly. Changing an input refreshes it.','note');
  const actions=el(workspace,'div','','result-actions');
  copy(actions,'Copy Prompt',()=>output.value);
  link(actions,'Open ChatGPT','https://chatgpt.com/','assistant-link');
  link(actions,'Open Copilot','https://m365.cloud.microsoft/chat','assistant-link');
  let current=0, inputs=[];
  const buttons=templates.map((template,i)=>{
    const b=action(grid,'',()=>select(i),'template-card');
    el(b,'span',template.icon,'template-icon').setAttribute('aria-hidden','true');
    el(b,'span',template.name);return b;
  });
  function render(){
    const t=templates[current];
    const context=t.fields.map(([name],i)=>name+': '+(inputs[i].value.trim()||'['+name+']')).join('\n');
    output.value='Act as a '+t.role+'.\n\n'+context+'\n\nApproach\n'+t.method+'\n\nDeliverables\n'+t.deliver+'\n\nQuality requirements\n'+t.quality;
  }
  function fillExample(){inputs.forEach((input,i)=>input.value=templates[current].fields[i][1]);render()}
  function select(index){
    current=index;const t=templates[index];title.textContent=t.name;
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',i===index));
    form.replaceChildren();inputs=t.fields.map(([name,sample])=>{
      const label=el(form,'label',name,'entry');const input=el(label,'textarea');input.rows=2;input.placeholder='e.g. '+sample;input.addEventListener('input',render);return input;
    });render();
  }
  select(0);
}
