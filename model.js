/* ===== model.js - predictions, advice tips and employee qualification check ===== */
function pred(c){var days=26+4.5*(c.rounds-2)+1.2*c.delay+0.35*c.gap+c.notice/12+SRC[c.src];days=Math.max(7,Math.round(days));
var z=1.4-0.09*c.gap-0.14*c.delay-0.012*c.notice-0.22*(c.rounds-2)+(c.src=="referral"?0.7:0);var p=Math.round(100/(1+Math.exp(-z)));return{days:days,p:p}}
function tips(){var t=[];if(S.rounds>2)t.push("Cutting interview rounds from "+S.rounds+" to 2 saves about "+Math.round(4.5*(S.rounds-2))+" days.");if(S.delay>2)t.push("Replying within 2 days instead of "+S.delay+" raises acceptance by about "+Math.round(pred(S).p-pred({rounds:S.rounds,gap:S.gap,delay:2,notice:S.notice,src:S.src}).p)*-1+" points.");if(S.gap>3)t.push("Closing the "+S.gap+"% salary gap is the fastest way to improve acceptance.");if(S.src!="referral")t.push("Referral hiring is about 8 days faster for similar roles.");return t.length?t.slice(0,3).join(" "):"This setup is already efficient. Keep replies fast and offers at market rate."}


/* ---- Employee qualification analysis (uses experience, skills, education only) ---- */
function ym(s){var d=new Date();if(s=="present")return d.getFullYear()*12+d.getMonth();var a=s.split("-");return+a[0]*12+(+a[1]-1)}
function yrs(e){return Math.max(0,(ym(e.to)-ym(e.from))/12)}
function fmt(n){return(Math.round(n*10)/10)+" yrs"}
function ageOf(dob){var d=new Date(dob),n=new Date();var a=n.getFullYear()-d.getFullYear();if(n<new Date(n.getFullYear(),d.getMonth(),d.getDate()))a--;return a}
function isRel(x,req){var t=(x.title+" "+x.work).toLowerCase();return req.titles.some(function(k){return t.indexOf(k)>-1})}
function evaluate(emp,role){
 var req=ROLE_REQ[role],t=(emp.skills.join(" ")+" "+emp.exp.map(function(x){return x.title+" "+x.work}).join(" ")).toLowerCase();
 var have=req.skills.filter(function(k){return t.indexOf(k)>-1}),miss=req.skills.filter(function(k){return have.indexOf(k)<0});
 var total=0,rel=0;emp.exp.forEach(function(x){var y=yrs(x);total+=y;if(isRel(x,req))rel+=y});
 var edu=emp.edu.toLowerCase(),eduOk=req.edu.some(function(k){return edu.indexOf(k)>-1});
 var score=Math.round(50*have.length/req.skills.length+30*Math.min(rel/req.minYears,1)+(eduOk?20:0));
 var ok=score>=70&&rel>=req.minYears,why=[];
 why.push(rel>=req.minYears?"Relevant experience "+fmt(rel)+" meets the "+req.minYears+"-year need":"Relevant experience "+fmt(rel)+" is below the "+req.minYears+"-year need");
 why.push(have.length+" of "+req.skills.length+" required skills found");
 why.push(eduOk?"Education fits the role":"Education does not match the role");
 return{score:score,ok:ok,have:have,miss:miss,rel:rel,total:total,eduOk:eduOk,why:why,req:req}}
