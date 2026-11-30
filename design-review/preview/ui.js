export function el(parent,tag,text='',cls=''){
  const e=document.createElement(tag);if(cls)e.className=cls;e.textContent=text;parent.append(e);return e;
}
export function link(parent,title,url,cls=''){
  const a=el(parent,'a',title,cls);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
}
export function action(parent,title,fn,cls=''){
  const b=el(parent,'button',title,cls);b.type='button';b.onclick=fn;return b;
}
export function copy(parent,title,getText){
  const button=action(parent,title,async()=>{
    const value=typeof getText==='function'?getText():getText;if(!value)return;
    try{await navigator.clipboard.writeText(value);button.textContent='Copied ✓'}
    catch{
      const field=el(parent,'textarea');field.value=value;field.setAttribute('aria-label','Select and copy this text');field.select();button.textContent='Select text and copy';
    }
    setTimeout(()=>button.textContent=title,2000);
  });return button;
}
export function details(parent,title){
  const d=el(parent,'details');el(d,'summary',title);return d;
}
export function prompt(parent,[name,value]){
  const d=details(parent,name);el(d,'p',value,'prompt');copy(d,'Copy prompt',value);return d;
}
export function cards(parent,items,descriptions=[]){
  const row=el(parent,'div','','cards');items.forEach(([name,url],i)=>{
    const a=link(row,'',url,'resource');el(a,'strong',name);if(descriptions[i])el(a,'span',descriptions[i]);el(a,'small','Visit resource ↗');
  });return row;
}
export function section(parent,title){el(parent,'h3',title)}
