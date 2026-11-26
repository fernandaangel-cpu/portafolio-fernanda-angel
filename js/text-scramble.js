/* Adapted from TextScramble, Motion Primitives by ibelick (c) 2024, MIT.
   https://github.com/ibelick/motion-primitives/blob/main/components/core/text-scramble.tsx
   React state/timer replaced with DOM updates; progression algorithm retained.
   Full license: assets/licenses/motion-primitives-MIT.txt */
export function textScramble(element,{duration=.65,speed=.04,characterSet='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'}={}){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||element.dataset.animating)return;
 const text=element.dataset.original||element.textContent;element.dataset.original=text;element.dataset.animating='true';element.setAttribute('aria-label',text);
 const steps=duration/speed;let step=0;
 const interval=setInterval(()=>{let scrambled='';const progress=step/steps;for(let i=0;i<text.length;i++){if(text[i]===' '){scrambled+=' ';continue;}scrambled+=progress*text.length>i?text[i]:characterSet[Math.floor(Math.random()*characterSet.length)];}element.textContent=scrambled;step++;if(step>steps){clearInterval(interval);element.textContent=text;delete element.dataset.animating;}},speed*1000);
}
