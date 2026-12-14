(() => {
  "use strict";
  const source="https://raw.githubusercontent.com/e4493089-cmyk/zeta-memory-userscript/main/zerobook-ios-loader.user.js";
  document.querySelectorAll("[data-zb-download]").forEach(button=>button.addEventListener("click",()=>downloadScript(source,"제로북 iOS 로더")));
  document.querySelectorAll("[data-zb-copy]").forEach(button=>button.addEventListener("click",()=>{const node=document.getElementById(button.dataset.zbCopy);if(node)copyText(node.textContent,"문장을 복사했어요.");}));

  // A direct link must reveal its destination, even inside a closed section.
  function reveal(hash) {
    if(!hash || hash.length<2 || hash[0]!=="#")return null;
    let id;
    try{id=decodeURIComponent(hash.slice(1));}catch(_){return null;}
    const target=document.getElementById(id);
    if(!target)return null;
    for(let node=target;node;node=node.parentElement){
      if(node.tagName==="DETAILS")node.open=true;
    }
    return target;
  }
  function revealLocation(){
    const target=reveal(location.hash);
    if(target)requestAnimationFrame(()=>target.scrollIntoView({block:"start"}));
  }
  document.addEventListener("click",event=>{
    const link=event.target.closest?.('a[href^="#"]');
    if(!link||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    const target=reveal(link.hash);
    if(target&&location.hash===link.hash)requestAnimationFrame(()=>target.scrollIntoView({block:"start"}));
    const toc=document.querySelector(".zb-toc");
    if(toc&&toc.contains(link)&&matchMedia("(max-width: 820px)").matches)toc.open=false;
  });
  window.addEventListener("hashchange",revealLocation);
  if(location.hash)revealLocation();

  const toc=document.querySelector(".zb-toc");
  if(toc&&matchMedia("(max-width: 820px)").matches)toc.open=false;
  const links=[...document.querySelectorAll(".zb-index a")];
  if("IntersectionObserver" in window){
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting)continue;
        for(const link of links){
          if(link.hash==="#"+entry.target.id)link.setAttribute("aria-current","location");
          else link.removeAttribute("aria-current");
        }
      }
    },{rootMargin:"-15% 0px -65% 0px"});
    for(const link of links){const section=document.getElementById(link.hash.slice(1));if(section)observer.observe(section);}
  }
})();
