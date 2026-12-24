'use strict';
const questions = [...document.querySelectorAll('.problem')];
const shortcuts = [...document.querySelectorAll('.workbook aside a')];
function current(){
 const offset=document.querySelector('header').offsetHeight+36;
 const active=questions.filter(x=>x.getBoundingClientRect().top<=offset).pop() || questions[0];
 for (const a of shortcuts) {
  if(a.hash==='#'+active.id)a.setAttribute('aria-current','location');
  else a.removeAttribute('aria-current');
 }
}
current();
window.addEventListener('scroll',current,{passive:true});
document.addEventListener('click',async ev=>{
 const b=ev.target.closest('button.copy');
 if(!b)return;
 const pre=b.nextElementSibling;
 try{await navigator.clipboard.writeText(pre.textContent);b.textContent='已复制'}
 catch{const r=document.createRange();r.selectNodeContents(pre);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);b.textContent='已选中，请复制'}
 setTimeout(()=>b.textContent='复制代码',2000);
});
