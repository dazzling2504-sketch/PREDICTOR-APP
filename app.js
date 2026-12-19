/* ===== app.js - render loop, events and start-up ===== */
function render(){
 document.getElementById("who").innerHTML=user?"+91 "+user.slice(0,2)+"•••••"+user.slice(7)+' · <a href="#" id="so" style="color:var(--ac)">Sign out</a>':"Hiring efficiency for KTCC";
 if(!user){document.getElementById("nv").innerHTML="";document.getElementById("m").innerHTML=loginView();bindLogin();return}
 document.getElementById("nv").innerHTML=TABS.map(function(x,i){return'<button data-t="'+i+'" class="'+(i==tab?"on":"")+'">'+x+'</button>'}).join("");
 document.getElementById("m").innerHTML=[rOverview,rPredict,rEmployees,rBenefits][tab]();bind()}
function upd(){var p=pred(S);document.getElementById("pd").textContent=p.days+" days";document.getElementById("pp").textContent=p.p+"%";document.getElementById("pt").textContent=tips();
 ["rounds","gap","delay","notice"].forEach(function(k){var u={rounds:"",gap:"%",delay:" d",notice:" d"}[k];document.getElementById("v"+k).textContent=S[k]+u})}
function bind(){
 if(tab==1){["rounds","gap","delay","notice"].forEach(function(k){document.getElementById("s"+k).oninput=function(e){S[k]=+e.target.value;upd()}});
  document.getElementById("sSrc").onchange=function(e){S.src=e.target.value;upd()};document.getElementById("sRole").onchange=function(e){S.role=e.target.value};upd()}
 if(tab==2){
  var f=document.getElementById("fRole");if(f)f.onchange=function(e){fRole=e.target.value;render()};
  document.querySelectorAll(".emp").forEach(function(c){c.onclick=function(){sel=+c.dataset.i;evalRole="";render();document.getElementById("m").scrollTop=0}});
  var b=document.getElementById("back");if(b)b.onclick=function(){sel=-1;render()};
  var r=document.getElementById("eRole");if(r)r.onchange=function(e){evalRole=e.target.value;render()}}}
document.getElementById("nv").onclick=function(e){var b=e.target.closest("button");if(b){tab=+b.dataset.t;sel=-1;render()}};
document.querySelector("header").onclick=function(e){if(e.target.id=="so"){e.preventDefault();user=null;step=0;render()}};
render();
