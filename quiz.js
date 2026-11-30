import {el,action,link,copy} from './ui.js';
export const approvedQuestions = [];
const sample={claim:'AI agents learned to surf on boxes while playing hide-and-seek.',fact:true,explain:'In a simulated game, seekers discovered that they could ride a box to reach the hiders.',why:'Rewarding a goal can produce strategies the designers never anticipated.',source:'https://openai.com/index/emergent-tool-use/'};
export function quiz(root,preview){
  const questions=approvedQuestions.length===4?approvedQuestions:preview?[sample]:[];
  if(!questions.length){el(root,'p','The four-question quiz is being prepared. Explore the original research while the questions are under review.');return}
  if(questions===approvedQuestions)el(root,'p','Read each claim, then choose fact or fiction.');
  else el(root,'p','Local practice round · The four launch questions are awaiting approval.','note');
  const stage=el(root,'div','','quiz-stage');let index=0,score=0;
  function show(){
    stage.replaceChildren();const q=questions[index];
    el(stage,'small','CHALLENGE '+(index+1)+' / '+questions.length+'   ·   '+score+' pts','eyebrow');el(stage,'h3',q.claim);el(stage,'p','Did this actually happen?');
    const choices=el(stage,'div','','choices');
    for(const answer of [true,false])action(choices,answer?'✓  Fact':'×  Fiction',()=>{
      choices.querySelectorAll('button').forEach(b=>b.disabled=true);const correct=answer===q.fact;if(correct)score++;
      el(stage,'h4',correct?'Correct':'The answer is '+(q.fact?'fact':'fiction'));el(stage,'p',q.explain);el(stage,'h4','Why it matters');el(stage,'p',q.why);
      link(stage,'Original research ↗',q.source);action(stage,index+1===questions.length?'See my score':'Next question',()=>{index++;if(index<questions.length)show();else finish()});
    });
  }
  function finish(){stage.replaceChildren();el(stage,'h3',score+' / '+questions.length);const summary='I scored '+score+' out of '+questions.length+' on Stranger Than Fiction in the AI Advent Calendar.';el(stage,'p',summary);copy(stage,'Copy score',summary);action(stage,'Play again',()=>{index=0;score=0;show()})}show();
}
