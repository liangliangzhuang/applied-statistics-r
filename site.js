'use strict';
const $ = q => document.querySelector(q);
const main = $('#view');
const esc = x => String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const pad = i => String(i).padStart(2,'0');
const download = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>';
const zip = (id,title,cls='fill') => '<a class="'+cls+'" href="downloads/'+id+'.zip" download>'+download+title+'</a>';
const back = '<a class="back" href="#home">← 返回首页</a>';
function wave(book) {
  const layer=[];
  for (let i=0; i<39; i++) {
    const k=i/38;
    const d=book ? 'M-30 '+(78+k*40)+' C140 '+(420-k*190)+' 212 '+(-40+460*k)+' 490 '+(20+290*k)
      : 'M-20 '+(245+k*89)+' C240 '+(515-390*k)+' 475 '+(-100+630*k)+' 930 '+(38+228*k);
    const color=i%7===0?'#006CB8':'#099BE5';
    layer.push('<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+(i%6===0?2:1)+'" opacity="'+(.16+.46*k)+'" '+(i%4===0?'stroke-dasharray="1 6" stroke-linecap="round"':'')+'/>');
  }
  for (let i=0;i<130;i++) {
    const x=(i*137)%430, y=148+69*Math.sin(x/91+.4)+(Math.sin(i*13)+Math.sin(i*3))*(i%38);
    layer.push('<circle cx="'+(book?x:x*2.1)+'" cy="'+y+'" r="'+(i%4+1)+'" fill="'+(i%5?'#099BE5':'#006CB8')+'" opacity="'+(.4+(i%5)*.14)+'"/>');
  }
  return '<svg aria-hidden="true" class="wave" viewBox="0 0 '+(book?'420':'890')+' 390">'+layer.join('')+'</svg>';
}
function hero(){
  return '<div class="hero"><div class="wrap split"><div class="intro"><div class="kicker">教材配套资源</div>'+
    '<h1>应用统计分析<br>与 <em>R</em> 语言实战</h1><p>汪建均　庄亮亮 <small>编著</small></p>'+
    '<div class="actions"><a class="fill" href="#chapters">按章学习 <span>→</span></a><a class="border" href="#appa">第一次使用 R</a>'+zip('all-chapters','下载全书实验包','link')+'</div></div>'+
    '<div class="art" aria-hidden="true">'+wave(false)+'<div class="book"><div class="paper"><b>应用统计分析与</b><strong><em>R</em> 语言实战</strong><small>汪建均　 庄亮亮　 编著</small>'+wave(true)+'<i>配 套 学 习 资 源</i></div></div></div></div></div>';
}
function directory(){
  return '<section class="wrap block" id="chapters"><div class="title"><h1>按章学习</h1><span>13 章　/　65 节</span></div><div class="grid">'+
    course.map((c,i)=>'<a class="chapter" href="#'+c.id+'"><div class="num">'+pad(i+1)+'</div><div><h3>'+c.title+'</h3></div><span>→</span></a>').join('')+
    '<a class="chapter extra" href="#appa"><div class="num">A</div><div><h3>第一次使用 R</h3></div><span>→</span></a>'+
    '<a class="chapter extra" href="#appb"><div class="num">B</div><div><h3>术语与常用 R 函数</h3></div><span>→</span></a></div></section>';
}
function cases(){
  return '<section class="wrap block" id="cases"><div class="title"><h1>综合案例</h1><a href="#ch13">第 13 章 →</a></div><div class="pair">'+
    '<article><div class="eyebrow">13.2　世界发展指标 · 2000–2023</div><h3>宏观经济监测</h3><p>切换经济体和观察期，比较经济增长与通货膨胀。选取两项指标，写一页监测简报。</p><p class="result">中国的年通货膨胀率从 2022 年的 1.97% 降至 2023 年的 0.23%。通胀放缓时，价格水平怎样变化？</p><div class="actions"><a href="monitor/index.html" class="fill">打开交互图 ↗</a>'+zip('macro-shiny','本地 Shiny 项目','link')+'</div></article>'+
    '<article><div class="eyebrow">13.3　warpbreaks · 54 条历史记录</div><h3>纺织工艺与断纱次数</h3><p>现行工艺是 A–M。选择候选工艺，判断证据是否支持平均断纱次数减少超过 5 次。</p>'+
    '<div class="switch"><button data-wool="0">A–H</button><button data-wool="1">B–H</button></div><p id="wool" aria-live="polite"></p><a href="#ch13-s03">设计配对确认试验 →</a></article></div></section>';
}
function wool(n){
  document.querySelectorAll('[data-wool]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.wool===n));
  $('#wool').textContent='估计减少 '+(n?'5.22 次，Tukey 95% 同时置信区间为 −10.08 至 20.53 次。':'−0.56 次，Tukey 95% 同时置信区间为 −15.86 至 14.75 次。')+'区间下限未超过 5 次，仍需独立确认。';
}
const counts = [10, 13, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11];
const slidePages = {
 ch02:75, ch03:62, ch04:68, ch05:70, ch06:99, ch07:93,
 ch08:78, ch09:82, ch10:82, ch11:59, ch12:79, ch13:84
};
const slidePDF = id => 'slides/'+id+'.pdf';
function resources(slides){
 const heading=slides?'教学课件':'习题与答案';
 const full=slides?'':'<a class="fill" href="exercises/all.pdf" download>'+download+'下载全书习题与答案 PDF</a>';
 const intro=slides?'点击章名在线阅读课堂版 PDF，或下载课件离线学习。':'全书 135 道题，每题后附参考答案。';
 return '<section class="wrap inner resources"><div class="kicker">教材配套资源</div><div class="title"><h1>'+heading+'</h1>'+full+'</div><p>'+intro+'</p><div class="shelf">'+course.map((c,i)=>{
  const pages=slides && slidePages[c.id];
  const href=pages?slidePDF(c.id):slides?'#'+c.id:'exercises/'+c.id+'.html';
  const label=pages?pages+' 页 · PDF':slides?'课件待发布':counts[i]+' 道题';
  const action=pages?'<a href="'+href+'" download="第'+(i+1)+'章 '+esc(c.title)+'.pdf">下载课件 ↓</a>':
   slides?'<a href="'+href+'">按章学习 →</a>':'<a href="exercises/'+c.id+'.pdf?v=12" download>习题与答案 PDF ↓</a>';
  return '<div class="shelf-row" id="row-'+c.id+'"><span class="num">'+pad(i+1)+'</span><a class="book-name" href="'+href+'">'+c.title+'</a><small>'+label+'</small>'+action+'</div>';
 }).join('')+'</div></section>';
}
function updates(){
  return '<section class="wrap block" id="updates"><div class="title"><h1>版本与勘误</h1><a href="https://github.com/liangliangzhuang/applied-statistics-r/issues">查看反馈 ↗</a></div><p>2026 年 12 月 28 日　·　新增第 2 至 13 章<a href="#slides">课堂版 PDF 课件</a>，可按章阅读和下载。</p><p>2026 年 12 月 24 日　·　资源 v1.2　<a href="exercises/all.pdf">全书习题与答案 PDF</a> 和各章 PDF 均按题号配对排版。</p><p>2026 年 12 月 24 日　·　资源 v1.1　新增 <a href="#exercises">135 道课后习题与分章参考答案</a>，课件单独列在教学课件页。</p><p>2026 年 12 月 24 日　·　资源 v1.0　上线分节代码、上机实验和两项综合案例。数据随实验包保存，宏观指标采用 WDI 2026 年 12 月 16 日快照。</p><p>反馈勘误时请注明章节、页码或脚本行号，以及所用的 R 版本。</p></section>';
}
function code(text,label,open=false){
 return '<details '+(open?'open':'')+'><summary>'+label+'</summary><button class="copy">复制代码</button><pre tabindex="0"><code>'+esc(text)+'</code></pre></details>';
}
function intervals(){
 return '<article class="demo"><h3>车重 3 000 磅，预测谁的燃油效率？</h3><div class="switch"><button data-car="0">平均响应</button><button data-car="1">单辆新车</button></div>'+
 '<div class="plot"><b></b><i></i></div><div class="axis"><span>13</span><span>17</span><span>21</span><span>25</span><span>29</span></div><small>英里 / 美制加仑</small><p id="mpg" aria-live="polite"></p></article>';
}
function car(n){
 document.querySelectorAll('[data-car]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.car===n));
 $('.plot b').style.cssText=n?'left:12.06%;right:8.94%;background:#c65223':'left:44.5%;right:41.38%';
 $('#mpg').textContent='点估计为 21.25。'+(n?'单辆车的 95% 预测区间为 14.93 至 27.57，还需考虑个体差异。':'同等车重下平均燃油效率的 95% 置信区间为 20.12 至 22.38。')+'模型基于 mtcars 历史车型。';
}
function practicePrompt(item){
 return '<h4>先想一想</h4><p>'+esc(item.task)+'</p><h4>动手验证</h4><ol>'+
  item.steps.map(step=>'<li>'+esc(step)+'</li>').join('')+'</ol>';
}
function practiceReview(item,label=''){
 const table=item.table, example=item.counterexample;
 let answer='';
 if(table){
  const heads=table[0].map(x=>'<th scope="col">'+esc(x)+'</th>').join('');
  const rows=table.slice(1).map(row=>'<tr><th scope="row">'+esc(row[0])+'</th>'+
   row.slice(1).map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('');
  answer='<div class="table-scroll" role="region" tabindex="0" aria-label="参考结果对照表"><table><thead><tr>'+
   heads+'</tr></thead><tbody>'+rows+'</tbody></table></div>';
 }
 answer+='<p>'+esc(item.reference)+'</p>';
 if(example)answer+='<p class="caution"><strong>'+esc(example.warning)+'</strong></p><pre tabindex="0"><code>'+
  esc(example.code)+'</code></pre><p>'+esc(example.explain)+'</p>';
 return '<details class="hint"><summary>'+label+'查看操作提示</summary><p>'+esc(item.hint)+'</p></details>'+
  '<details class="reference"><summary>'+label+'查看参考结果与解释</summary>'+answer+'</details>';
}
function practice(c){
 const options=c.scenarios;
 const prompt=options?'<p class="choice">'+esc(c.task)+'</p>'+options.map((s,i)=>
  '<h4 class="scenario">'+esc(s.title)+'</h4>'+practicePrompt(s)+
  (i===1?'<a href="#cases">前往综合案例核对工艺比较 →</a>':'')).join(''):practicePrompt(c);
 const review=options?options.map(s=>practiceReview(s,esc(s.title.split('　')[0])+'　')).join(''):practiceReview(c);
 return '<div class="task" id="task-'+c.id+'" tabindex="-1"><div class="eyebrow">统计思考与实践　/　practice.R</div>'+
  '<h3>'+esc(c.name)+'</h3>'+prompt+
  '<p class="run-note">先写下判断。打开本章实验包中的 <code>course.Rproj</code>，在新会话中独立运行 <code>practice.R</code>，无须先运行 <code>start.R</code>。</p>'+
  code(c.starter,'查看起始代码')+'<h4>解释结果</h4><p>'+esc(c.submit)+'</p>'+review+'</div>';
}
function chapter(c,j){
 const n=+c.id.slice(2), active=j||c.sec, links=c.sections.map((name,k)=>{
   const a=k+1;
   return '<a '+(active===a?'aria-current="location"':'')+' href="#'+c.id+'-s'+pad(a)+'"><b>'+n+'.'+a+'</b><span>'+name+(c.sec===a?' <small>实践</small>':'')+'</span></a>';
 }).join('');
 const [start,end,text]=c.snippets[active-1];
 const task=c.sec===active?practice(c):'';
 const slides=slidePages[c.id]?'<a href="'+slidePDF(c.id)+'">教学课件（PDF，'+slidePages[c.id]+' 页） →</a>':'<a href="#slides-'+c.id+'">教学课件 <small>待发布</small></a>';
 const extra=n===5&&active===4?intervals():n===13&&active===2?'<p><a href="monitor/index.html">打开宏观经济监测交互图 ↗</a>　<a href="downloads/macro-shiny.zip" download>下载 Shiny 项目 ↓</a></p>':n===13&&active===3?'<p><a href="#cases">比较 A–H 与 B–H 两种工艺 →</a>　实验包中的 confirmation/pairs.csv 是空白记录表。 <a href="#ch13-s02">返回本章实践 →</a></p>':'';
 return '<div class="wrap inner"><a class="back" href="#chapters">← 全部章节</a><div class="title"><div><div class="kicker">第 '+n+' 章</div><h1>'+c.title+'</h1></div>'+zip(c.id,'本章实验包')+'</div><p class="lead">'+esc(c.question)+'</p><div class="related"><a href="exercises/'+c.id+'.html">本章习题与答案（'+counts[n-1]+' 题） →</a>'+slides+'</div>'+
 '<div class="lesson"><aside><h3>本章内容</h3>'+links+'</aside><section><h2>'+n+'.'+active+'　'+c.sections[active-1]+'</h2>'+extra+task+
 '<h3>上机准备</h3><p>完整解压后，用 RStudio 打开本章的 <code>course.Rproj</code>。在新会话中先运行 <code>start.R</code> 的准备段，再按节顺序执行。</p>'+
 '<p><b>本章资料　</b>'+esc(c.data)+'</p><p><b>所需扩展包　</b>'+(c.packages.join('、')||'主脚本只需 R 自带程序包')+'</p>'+
 code(c.setup,'运行准备')+code(text,'start.R　·　第 '+start+'–'+end+' 行',true)+
 '</section></div><div class="next">'+(n>1?'<a href="#ch'+pad(n-1)+'">← 上一章</a>':'<a href="#appa">← 第一次使用 R</a>')+
 (n<13?'<a href="#ch'+pad(n+1)+'">下一章 →</a>':'<a href="#appb">术语与函数 →</a>')+'</div></div>';
}
function glossary(){
 return '<div class="wrap inner">'+back+'<div class="kicker">附录 B</div><h1>术语与常用 R 函数</h1><p>按中英文术语、缩写、函数名或函数用途检索。点击节号查看对应的上机内容。</p><div class="find"><input id="query" type="search" aria-label="搜索术语与函数" placeholder="例如　标准误、ANOVA、predict()"><select id="kind" aria-label="内容类型"><option value="">全部</option><option value="term">统计术语</option><option value="func">R 函数</option></select></div><p id="total" aria-live="polite"></p><div id="results"></div></div>';
}
function search(){
 const q=$('#query').value.toLowerCase().trim(), kind=$('#kind').value;
 const results=indexTerms.filter(([t,u])=>(!kind||kind===(u?'func':'term'))&&(t+' '+u).toLowerCase().includes(q));
 $('#total').textContent=results.length?'共 '+results.length+' 条':'没有匹配项，请缩短关键词或选择全部类型。';
 $('#results').innerHTML=results.map(([t,u,refs])=>'<div class="term"><div><b>'+esc(t)+'</b>'+(u?'<p>'+esc(u)+'</p>':'')+'</div><div>'+refs.map(ref=>{
   const [n,j]=ref.split('.');
   return '<a href="#'+(n==='A'?'appa-s'+pad(j):'ch'+pad(n)+'-s'+pad(j))+'">'+ref+'</a>';
 }).join('')+'</div></div>').join('');
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.hasAttribute('data-wool'))wool(+b.dataset.wool);
 if(b.hasAttribute('data-car'))car(+b.dataset.car);
 if(b.classList.contains('copy')){
  const pre=b.nextElementSibling;
  try{await navigator.clipboard.writeText(pre.textContent);b.textContent='已复制'}
  catch{const r=document.createRange();r.selectNodeContents(pre);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);b.textContent='已选中，请复制'}
  setTimeout(()=>b.textContent='复制代码',2000);
 }
});
const practiceKey=/^practice-(ch(?:0[1-9]|1[0-3]))$/;
function hasPractice(c){
 if(!c?.name||!c.task||!c.starter||!c.submit||!Number.isInteger(c.sec))return false;
 if(!c.sections?.[c.sec-1]||!c.snippets?.[c.sec-1])return false;
 const tasks=c.scenarios||[c];
 return Array.isArray(tasks)&&tasks.length>0&&tasks.every(item=>
  item?.task&&Array.isArray(item.steps)&&item.steps.length&&item.hint&&item.reference);
}
function locatePractice(task){
 // Limit the gap to the task margin so the previous heading stays behind the sticky header.
 requestAnimationFrame(()=>{
  if(!task.isConnected)return;
  const inset=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;
  const bottom=$('header').getBoundingClientRect().bottom;
  const gap=Math.min(inset-bottom,parseFloat(getComputedStyle(task).marginTop));
  task.focus({preventScroll:true});
  window.scrollTo(0,window.scrollY+task.getBoundingClientRect().top-bottom-Math.max(8,gap));
 });
}
function route(){
 const key=location.hash.slice(1)||'home', m=key.match(/^ch(\d{2})(?:-s(\d{2}))?$/), a=key.match(/^appa(?:-s0([1-6]))?$/);
 const entry=key.match(practiceKey);
 const c=entry?course.find(item=>item.id===entry[1]):m&&course[+m[1]-1];
 let nav=key, target='', heading='';
 if(entry&&!hasPractice(c)){
  nav='chapters';heading='统计思考与实践';
  main.innerHTML='<div class="wrap inner"><h1>'+heading+'</h1><p>'+entry[1]+' 的实践数据或小节配置不完整。</p><a href="#chapters">返回章节目录</a></div>';
 }else if(entry||(m&&c&&(!m[2]||c.sections[+m[2]-1]))){
  main.innerHTML=chapter(c,entry?c.sec:+m[2]); nav='chapters';heading=c.title;
  if($('#mpg'))car(0);
  if(entry)target='#task-'+c.id;
  else if(m[2]&&matchMedia('(max-width:800px)').matches) target='.lesson section';
 }else if(a){
  main.innerHTML='<div class="wrap inner beginner">'+back+$('#first').innerHTML+'</div>';heading='第一次使用 R';nav='chapters';
  if(a[1])target='#step'+a[1];
 }else if(key==='appb'||key==='glossary'){
  main.innerHTML=glossary();search();$('#query').oninput=search;$('#kind').onchange=search;heading='术语与常用 R 函数';nav='appb';
 }else if(key==='chapters'){main.innerHTML=directory();heading='按章学习'}
 else if(key==='cases'){main.innerHTML=cases();wool(1);heading='综合案例'}
 else if(key==='updates'){main.innerHTML=updates();heading='版本与勘误'}
 else if(key==='exercises'){main.innerHTML=resources(false);heading='习题与答案'}
 else if(key==='slides'||/^slides-ch(0[1-9]|1[0-3])$/.test(key)){
  main.innerHTML=resources(true);heading='教学课件';nav='slides';
  if(key!=='slides'){target='#row-'+key.slice(7);$(target).classList.add('chosen')}
 }else{main.innerHTML=hero();nav='home'}
 document.body.classList.toggle('homepage',nav==='home');
 document.title=(heading?heading+' · ':'')+'应用统计分析与 R 语言实战 · 教材配套资源';
 document.querySelectorAll('nav a').forEach(link=>{if(link.hash==='#'+nav)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current')});
 if(entry&&target)locatePractice($(target));
 else if(target)$(target).scrollIntoView({block:nav==='slides'?'center':'start'});else window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
window.addEventListener('pageshow',e=>{
 if(e.persisted&&practiceKey.test(location.hash.slice(1)))route();
});
route();
