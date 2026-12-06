import {useEffect} from "react";

// Animate visible text without hiding content before JavaScript or intercepting scroll.
export default function useTextEntrance(){
 useEffect(()=>{
  if(!("IntersectionObserver" in window) || !Element.prototype.animate)return;
  const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
  const animations=new Map<Element,Animation>();
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries){
    if(!entry.isIntersecting || preference.matches)continue;
    animations.get(entry.target)?.cancel();
    const animation=entry.target.animate([{opacity:.35,transform:"translateY(17px)"},{opacity:1,transform:"translateY(0)"}],{duration:400,easing:"cubic-bezier(.2,.72,.24,1)"});
    animations.set(entry.target,animation);
    animation.onfinish=()=>animations.delete(entry.target);
   }
  },{threshold:.06});
  document.querySelectorAll("h1,h2,h3,p,small,li,summary,.status,.actions a,.hero-foot a,header a,header button,.skill-nav button,footer a,footer span").forEach(el=>{
   if(!el.closest(".skills, .portrait-story"))observer.observe(el);
  });
  function reduce(){if(preference.matches){animations.forEach(a=>a.cancel());animations.clear()}}
  preference.addEventListener?.("change",reduce);
  return ()=>{observer.disconnect();preference.removeEventListener?.("change",reduce);animations.forEach(a=>a.cancel())};
 },[]);
}
