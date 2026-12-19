(() => {
  const controls=document.querySelector('#faq-controls');
  const field=controls.querySelector('input'), reset=controls.querySelector('#faq-reset');
  const tabs=[...controls.querySelectorAll('#faq-tabs button')];
  const clean=s=>s.toLowerCase().replace(/\s+/g,'');
  const rows=[], headings=[];
  let heading, selected=0;
  for(const el of document.querySelectorAll('.faq-page > h3, .faq-page > details')){
    if(el.tagName==='H3'){
      if(el.id==='report-help')break;
      heading=el;
      headings.push(el);
      continue;
    }
    const title=el.querySelector('summary').textContent;
    const product=['qa-studio','qa-mask','qa-ooc'].indexOf(heading.id);
    const tags=[0, heading.id==='qa-tools'?8:product<0?2:product+3];
    if(heading.id==='qa-install'||/설치|업데이트|앱에서 옮기/.test(title))tags.push(1);
    if(heading.id==='qa-ios'||/아이폰|iOS|Safari/.test(title))tags.push(6);
    if(/안 |못 |없|오류|실패|실행되지|멈|늦|거절|거부|건너뛰|0자|떠요|이상|사라|겹쳐|반복|달라|코드만|그대로|0턴|빠지/.test(title))tags.push(7);
    const key=clean(heading.textContent+' '+tabs[tags[1]].textContent+' '+el.textContent);
    rows.push({el,heading,tags,key});
  }
  function render(){
    const query=field.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const visible=new Set();
    let count=0;
    for(const row of rows){
      row.el.hidden=!row.tags.includes(selected)||!query.every(word=>row.key.includes(word));
      if(!row.el.hidden){visible.add(row.heading);count++;}
    }
    headings.forEach(h=>h.hidden=!visible.has(h));
    tabs.forEach((t,i)=>t.setAttribute('aria-pressed',String(i===selected)));
    controls.querySelector('[role=status]').textContent=count?'질문 '+count+'개':'일치하는 질문이 없어요. 검색어를 줄이거나 전체를 선택해 보세요.';
    reset.hidden=!query.length&&!selected;
  }
  function clear(){selected=0;field.value='';render();}
  tabs.forEach((t,i)=>t.onclick=()=>{selected=i;render();});
  field.oninput=render;
  reset.onclick=()=>{clear();field.focus();};
  controls.hidden=false;
  render();
  function reveal(hash){
    const target=document.getElementById(hash.slice(1));
    if(!target)return;
    if(target.closest('[hidden]'))clear();
    const item=target.closest('details');
    if(item)item.open=true;
    requestAnimationFrame(()=>target.scrollIntoView());
  }
  window.addEventListener('hashchange',()=>reveal(location.hash));
  document.addEventListener('click',e=>{
    const link=e.target.closest('a[href^="#"]');
    if(link)reveal(link.hash);
  });
  if(location.hash)reveal(location.hash);
})();