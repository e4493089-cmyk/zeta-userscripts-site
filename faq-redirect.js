(() => {
  const moved = ["faq","qa-install","tampermonkey","firefox-raw","qa-ios","ios-backup-error","qa-txt","txt-switch","txt-speed","txt-error","firefox-then","qa-api","api-other","turn-story","short-summary","slow-save","qa-inject","injection-principle","repeat-guide","retry-memory","plugin-memory","snapshot-injection","multi-check","qa-data","zb-terms","carry-room","report-help"];
  function forward(){
    if(moved.includes(location.hash.slice(1))) location.replace("faq.html"+location.hash);
  }
  forward();
  window.addEventListener("hashchange",forward);
})();