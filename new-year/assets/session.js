"use strict";
// UI-only session adapter for the static preview. This is NOT authentication or
// authorization. The eventual backend must replace it with verified sessions.
window.WishSession=(()=>{
 const marker="wishdrop-demo-session-v1",stateKey="wishdrop-demo-data-v1",cardsKey="wishdrop-demo-cards-v1";
 const routes=new Set(["overview","inbox","sent","liked","scheduled","create","quizzes","premium","profile","settings"]);
 const {themes,quizzes}=window.WISHDROP;
 const get=(key,fallback)=>{try{return JSON.parse(sessionStorage.getItem(key)||"null")??fallback}catch{return fallback}};
 const set=(key,val)=>{try{sessionStorage.setItem(key,JSON.stringify(val));return true}catch{return false}};
 function normalize(target){
  if(typeof target!=="string"||target.length>1500)return "user/overview";
  if(target.startsWith("user/")&&routes.has(target.slice(5)))return target;
  if(["public/create","public/play"].includes(target))return target;
  if(target.startsWith("public/theme=")&&themes.some(t=>t[0]===target.slice(13)))return target;
  if(target.startsWith("public/quiz=")&&quizzes.some(q=>q.id===target.slice(12)))return target;
  if(target.startsWith("public/challenge=")){try{const p=JSON.parse(decodeURIComponent(target.slice(17))),q=quizzes.find(q=>q.id===p.quiz);if(q&&Number.isInteger(p.score)&&p.score>=0&&p.score<=q.questions.length)return "public/challenge="+encodeURIComponent(JSON.stringify({quiz:q.id,score:p.score}));}catch{}}
  return "user/overview";
 }
 const active=()=>get(marker,false)===true;
 const start=()=>set(marker,true);
 const end=()=>{try{[marker,stateKey,cardsKey].forEach(key=>sessionStorage.removeItem(key))}catch{}};
 const loginUrl=(target="user/overview")=>"portal.html?next="+encodeURIComponent(normalize(target))+"#login";
 const next=()=>normalize(new URLSearchParams(location.search).get("next"));
 const destination=target=>{const n=normalize(target);return n.startsWith("public/")?"./?v=5#"+n.slice(7):"portal.html?v=5#"+n};
 const loadState=()=>active()?get(stateKey,{}):{};
 const saveState=data=>active()&&set(stateKey,data);
 const cards=()=>{const a=active()?get(cardsKey,[]):[];return Array.isArray(a)?a:[]};
 const recordCard=card=>{if(!active())return false;const a=cards();a.unshift(card);return set(cardsKey,a.slice(0,50))};
 const deleteCard=id=>active()&&set(cardsKey,cards().filter(c=>c.id!==id));
 return {active,start,end,normalize,loginUrl,next,destination,loadState,saveState,cards,recordCard,deleteCard};
})();
