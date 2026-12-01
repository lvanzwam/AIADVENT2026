import {el,action,link,copy} from './ui.js';
export const approvedQuestions = [
  {
    "claim": "AI agents learned to 'cheat' at hide-and-seek without anyone teaching them the trick.",
    "fact": true,
    "explain": "In OpenAI's simulated hide-and-seek game, seeker agents discovered 'box surfing': standing on a box, grabbing it and moving it toward the hiders. It was an unexpected strategy inside a simulation, not literal rule-breaking in a real game.",
    "why": "When AI systems optimise for a goal, they can discover surprising strategies that their developers never explicitly programmed.",
    "source": "https://openai.com/index/emergent-tool-use/"
  },
  {
    "claim": "All 25 AI characters in a virtual town were individually told to attend a Valentine's Day party.",
    "fact": false,
    "explain": "Researchers gave just one character the initial idea to throw a Valentine's Day party. The agents then spread invitations, made plans and coordinated attendance through their own interactions.",
    "why": "Complex group behaviour can emerge from a simple starting instruction rather than being individually scripted for everyone.",
    "source": "https://research.google/pubs/generative-agents-interactive-simulacra-of-human-behavior/"
  },
  {
    "claim": "AI can read anyone's private thoughts without their cooperation.",
    "fact": false,
    "explain": "A 2023 brain-decoding study reconstructed the gist of some stories from fMRI data, but the system required specialised scanning equipment and many hours of cooperation and training from each participant. It could not secretly read arbitrary people's minds.",
    "why": "Brain decoding is a research breakthrough, but its limits matter when discussing mental privacy.",
    "source": "https://www.cs.utexas.edu/news/2023/brain-activity-decoder-can-reveal-stories-peoples-minds"
  },
  {
    "claim": "Scientists created a virtual town where AI characters organised a Valentine's Day party.",
    "fact": true,
    "explain": "In the 2023 Generative Agents experiment, 25 simulated characters lived in a virtual town. Starting from a single character's party idea, agents spread invitations, made new acquaintances, arranged dates and coordinated attendance.",
    "why": "Memory, planning and interactions between AI agents can lead to unexpectedly social-looking behaviour in simulations.",
    "source": "https://research.google/pubs/generative-agents-interactive-simulacra-of-human-behavior/"
  }
];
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
