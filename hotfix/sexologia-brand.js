(()=>{
"use strict";
if(window.__sexologiaBrandFixInstalled)return;
window.__sexologiaBrandFixInstalled=true;
const title="Sexologia e Psicanálise Givanildo | Atendimento Online";
const description="Atendimento online em Sexologia e Psicanálise com Givanildo. Escuta respeitosa sobre sexualidade, intimidade e relacionamentos.";
function updateMeta(){
 document.title=title;
 const canonical=document.querySelector('link[rel="canonical"]');
 if(canonical)canonical.href="https://sexologia-givanildo.vercel.app/";
 const meta=document.querySelector('meta[name="description"]');
 if(meta)meta.content=description;
 for(const [name,value] of [["og:title",title],["og:description",description],["og:url","https://sexologia-givanildo.vercel.app/"],["og:site_name","Sexologia e Psicanálise Givanildo"]]){
  const node=document.querySelector('meta[property="'+name+'"]');
  if(node)node.content=value;
 }
}
function rebrandApp(){
 const root=document.getElementById("root");
 const replace=value=>String(value??"")
  .replace(/Psicologia e Psicanálise/gi,"Sexologia e Psicanálise")
  .replace(/Psicologia Infantil/gi,"Sexologia")
  .replace(/Psicologia Clínica/gi,"Sexologia")
  .replace(/Psicologia/gi,"Sexologia")
  .replace(/psicologia/gi,"Sexologia")
  .replace(/psicoterapia/gi,"atendimento")
  .replace(/(?:Atuação|Atuando) em Sexologia/gi,"Sexologia");
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 const nodes=[];
 while(walker.nextNode())nodes.push(walker.currentNode);
 for(const node of nodes){
  const parent=node.parentElement;
  if(!parent||parent.closest("script,style,textarea"))continue;
  const updated=replace(node.nodeValue);
  if(updated!==node.nodeValue)node.nodeValue=updated;
 }
 const scope=root||document.body;
 for(const el of scope.querySelectorAll("[aria-label],[title],[placeholder],[alt]")){
  for(const attr of ["aria-label","title","placeholder","alt"]){
   if(el.hasAttribute(attr)){
    const before=el.getAttribute(attr),after=replace(before);
    if(before!==after)el.setAttribute(attr,after);
   }
  }
 }
 for(const link of document.querySelectorAll("a")){
  const label=(link.textContent||"").replace(/\s+/g," ").trim().toLocaleLowerCase("pt-BR");
  if(label==="sobre o profissional")link.setAttribute("href","#sexologia-owner");
 }
}
function run(){updateMeta();rebrandApp();}
if(document.readyState==="loading"){
 document.addEventListener("DOMContentLoaded",()=>{run();setTimeout(run,600);setTimeout(run,1600);},{once:true});
}else{run();setTimeout(run,600);setTimeout(run,1600);}
})();