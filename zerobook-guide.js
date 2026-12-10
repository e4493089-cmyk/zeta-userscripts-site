(() => {
  "use strict";
  const source="https://raw.githubusercontent.com/e4493089-cmyk/zeta-memory-userscript/main/zerobook-ios-loader.user.js";
  document.querySelectorAll("[data-zb-download]").forEach(button=>button.addEventListener("click",()=>downloadScript(source,"제로북 iOS 로더")));
  document.querySelectorAll("[data-zb-copy]").forEach(button=>button.addEventListener("click",()=>{const node=document.getElementById(button.dataset.zbCopy);if(node)copyText(node.textContent,"문장을 복사했어요.");}));
  const links=[...document.querySelectorAll(".zb-index a")];
  if("IntersectionObserver" in window){
    const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;for(const link of links){if(link.hash==="#"+entry.target.id)link.setAttribute("aria-current","location");else link.removeAttribute("aria-current");}}},{rootMargin:"-15% 0px -65% 0px"});
    for(const link of links){const section=document.querySelector(link.hash);if(section)observer.observe(section);}
  }
})();