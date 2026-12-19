/* ===== views.js - HTML for each screen ===== */
function bar(v,c){return '<div class="bar '+(c||"")+'"><i style="width:'+v+'%"></i></div>'}
function slider(id,l,min,max,v,u){return '<label>'+l+': <b id="v'+id+'">'+v+u+'</b><input type="range" id="s'+id+'" min="'+min+'" max="'+max+'" value="'+v+'"></label>'}
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function pill(x){return '<span class="pill">'+x+'</span>'}

function rOverview(){var h='<div class="kpis"><div class="card kpi"><small>Avg time-to-hire</small><b>34 days</b><small class="bad">8 days above target</small></div><div class="card kpi"><small>Offer acceptance</small><b>71%</b><small class="good">+4% this quarter</small></div><div class="card kpi"><small>Cost per hire</small><b>₹18,400</b><small>Referral hires: ₹6,200</small></div><div class="card kpi"><small>6-month retention</small><b>83%</b><small>Predicted next: 80%</small></div></div>';
h+='<h2>Where candidates drop out</h2><div class="card">';
funnel.forEach(function(f,i){var drop=i?Math.round(100-f[1]/funnel[i-1][1]*100):0;h+='<div class="row"><span>'+f[0]+'</span><span>'+f[1]+(i?' <span class="'+(drop>50?'bad':'')+'">(−'+drop+'%)</span>':'')+'</span></div>'+bar(f[2],drop>50?"d":"")});
h+='<div class="tip">Biggest leak: Applied → Screened loses 47%. Screening takes 9 days on average. Shortlisting within 3 days would recover about 6 candidates a quarter.</div></div>';
h+='<h2>What slows your hiring most</h2><div class="card">';
factors.forEach(function(f){h+='<div class="row"><span>'+f[0]+'</span><b>'+f[1]+'%</b></div>'+bar(f[1]*2.6,f[1]>25?"w":"")});
h+='<small class="sub">Factor importance from the random forest model, shown as share of explained variation. Sample data for demo.</small></div>';return h}
function rPredict(){var p=pred(S);var h='<div class="card"><div class="sub">New vacancy settings</div>';
h+='<label>Role<select id="sRole">'+["Sales","Accounts","Technician","Admin"].map(function(x){return '<option'+(x==S.role?' selected':'')+'>'+x+'</option>'}).join("")+'</select></label>';
h+='<label>Hiring source<select id="sSrc">'+["portal","referral","walk-in","agency"].map(function(x){return '<option'+(x==S.src?' selected':'')+'>'+x+'</option>'}).join("")+'</select></label>';
h+=slider("rounds","Interview rounds",1,6,S.rounds,"")+slider("gap","Offer below market",0,20,S.gap,"%")+slider("delay","Days to reply to candidates",0,10,S.delay," d")+slider("notice","Candidate notice period",0,90,S.notice," d")+'</div>';
h+='<div class="card"><div class="row"><div><div class="sub">Predicted time-to-fill</div><p class="big" id="pd">'+p.days+' days</p></div><div><div class="sub">Offer acceptance</div><p class="big" id="pp">'+p.p+'%</p></div></div><div class="tip" id="pt"></div></div>';return h}


function empList(){
 var roles=["All"].concat(Object.keys(ROLE_REQ));
 var h='<h2>Employees</h2><div class="card"><label style="margin-top:0">Check qualification for role<select id="fRole">'+roles.map(function(r){return'<option'+(r==fRole?' selected':'')+'>'+r+'</option>'}).join("")+'</select></label><div class="sub" style="margin-top:6px">"All" uses each employee’s own role. Tap an employee for full details.</div></div>';
 EMP.forEach(function(e,i){var role=fRole=="All"?e.role:fRole,r=evaluate(e,role);
  h+='<div class="card cand emp" data-i="'+i+'"><div class="row"><div class="who"><span class="av">'+e.name.split(" ").map(function(x){return x[0]}).join("")+'</span><div><b>'+esc(e.name)+'</b><div class="sub">'+esc(e.desig)+' · '+esc(e.dept)+'</div></div></div><span class="pill '+(r.ok?'':'d')+'">'+(r.ok?'Qualified':'Not qualified')+'</span></div>'+bar(r.score,r.ok?"":"d")+'<div class="row"><small>For: <b>'+role+'</b></small><small>Relevant exp: <b>'+fmt(r.rel)+'</b> · Score <b>'+r.score+'</b></small></div></div>'});
 return h}
function kv(a,b){return'<div class="kv"><span>'+a+'</span><b>'+esc(String(b))+'</b></div>'}
function empDetail(){
 var e=EMP[sel],role=evalRole||e.role,r=evaluate(e,role);
 var h='<button class="btn s sm" id="back">← All employees</button>';
 h+='<div class="card" style="margin-top:12px"><div class="who"><span class="av big">'+e.name.split(" ").map(function(x){return x[0]}).join("")+'</span><div><b style="font-size:18px">'+esc(e.name)+'</b><div class="sub">'+esc(e.desig)+' · '+e.id+'</div></div></div></div>';
 h+='<div class="card"><b>Qualification check</b><label>Check against role<select id="eRole">'+Object.keys(ROLE_REQ).map(function(k){return'<option'+(k==role?' selected':'')+'>'+k+'</option>'}).join("")+'</select></label>';
 h+='<p class="big '+(r.ok?'good':'bad')+'" style="margin-top:12px">'+(r.ok?'Qualified':'Not qualified')+'</p>'+bar(r.score,r.ok?"":"d")+'<div class="sub">Score '+r.score+'/100 for '+role+'</div><ul class="f">'+r.why.map(function(x){return'<li>'+x+'</li>'}).join("")+'</ul>';
 h+='<b>Skills found</b><div>'+(r.have.length?r.have.map(pill).join(""):'<span class="sub">None</span>')+'</div><b>Skills missing</b><div>'+(r.miss.length?r.miss.map(function(x){return'<span class="pill w">'+x+'</span>'}).join(""):'<span class="sub">None. Full match.</span>')+'</div>';
 h+='<div class="tip">'+(r.ok?'Meets the requirement based on work experience, skills and education.':'To qualify: '+(r.rel<r.req.minYears?'gain more relevant experience; ':'')+(r.miss.length?'train in '+r.miss.slice(0,3).join(", ")+'; ':'')+(r.eduOk?'':'update education proof.'))+' Gender, age and religion are not used in this check.</div></div>';
 h+='<div class="card"><b>Personal details</b>'+kv("Full name",e.name)+kv("Gender",e.gender)+kv("Date of birth",e.dob+" (age "+ageOf(e.dob)+")")+kv("Marital status",e.marital)+kv("Blood group",e.blood)+kv("Phone","+91 "+e.phone)+kv("Email",e.email)+kv("Address",e.address+", "+e.city)+kv("Emergency contact",e.emergency)+'</div>';
 h+='<div class="card"><b>Professional details</b>'+kv("Employee ID",e.id)+kv("Department",e.dept)+kv("Designation",e.desig)+kv("Employment type",e.type)+kv("Date of joining",e.doj)+kv("Reporting manager",e.manager)+kv("Salary (monthly)",e.salary)+kv("Education",e.edu)+kv("Certifications",e.certs.length?e.certs.join(", "):"None")+kv("Skills",e.skills.join(", "))+kv("Total experience",fmt(r.total))+'</div>';
 h+='<div class="card"><b>Work experience</b><div class="sub">Marked ✓ if relevant to '+role+'. Relevant total: '+fmt(r.rel)+'</div>';
 e.exp.slice().reverse().forEach(function(x){var rl=isRel(x,r.req);h+='<div class="tl"><div class="row"><b>'+esc(x.title)+'</b><span class="pill '+(rl?'':'w')+'">'+(rl?'✓ Relevant':'Other')+'</span></div><div class="sub">'+esc(x.co)+' · '+x.from+' to '+x.to+' · '+fmt(yrs(x))+'</div><div style="font-size:14px">'+esc(x.work)+'</div></div>'});
 return h+'</div>'}
function rEmployees(){return sel<0?empList():empDetail()}

function rBenefits(){return '<h2>Benefits for SME recruiters</h2><div class="card"><ul class="f"><li><b>Know why hiring is slow.</b> A bottleneck map shows the exact stage where time and candidates are lost.</li><li><b>Plan before you post.</b> Predicts time-to-fill and offer acceptance for each vacancy.</li><li><b>Works with small data.</b> Built for 50–300 past hires, not thousands.</li><li><b>Plain-language advice.</b> Each prediction comes with a reason a business owner can act on.</li><li><b>Lower cost per hire.</b> Shows which sources (referral, portal, agency) give the best return.</li><li><b>Fewer offer rejections.</b> Flags salary gaps and long notice periods before you make the offer.</li><li><b>Fair screening.</b> Bias check warns if scores drift toward one group.</li><li><b>WhatsApp updates.</b> Interview reminders and candidate replies without extra software.</li><li><b>No HR analyst needed.</b> Models retrain on KTCC’s own records.</li></ul></div>'}

function loginView(){var h='<div class="card" style="margin-top:20px"><h2 style="margin-top:0">Sign in as recruiter</h2>';
if(step==0)h+='<div class="sub">Enter your mobile number to continue. Demo mode accepts any 4-digit code.</div><label>Mobile number<div class="row" style="gap:6px;margin-top:4px"><span class="pill" style="padding:9px 12px;font-size:14px;margin:0">+91</span><input class="inp" id="ph" inputmode="numeric" maxlength="10" placeholder="10-digit number" style="margin:0"></div></label><div id="er" class="bad sub"></div><button class="btn" id="go">Send code</button>';
else h+='<div class="sub">Enter the 4-digit code sent to +91 '+ph+'. Demo mode: any 4 digits work. Real SMS needs a backend.</div><label>One-time code<input class="inp" id="otp" inputmode="numeric" maxlength="4" placeholder="4-digit code"></label><div id="er" class="bad sub"></div><button class="btn" id="vf">Verify and sign in</button><button class="btn s" id="chg">Change number</button>';
return h+'<div class="sub" style="margin-top:12px">Your number is used only to sign in and to share hiring updates.</div></div>'}
function bindLogin(){var g=document.getElementById("go"),v=document.getElementById("vf"),c=document.getElementById("chg");
if(g)g.onclick=function(){var p=document.getElementById("ph").value.replace(/\D/g,"");if(!/^[6-9]\d{9}$/.test(p)){document.getElementById("er").textContent="Enter a 10-digit mobile number starting with 6, 7, 8 or 9.";return}ph=p;step=1;render()};
if(v)v.onclick=function(){if(!/^\d{4}$/.test(document.getElementById("otp").value)){document.getElementById("er").textContent="Enter the 4-digit code.";return}user=ph;step=0;tab=0;render()};
if(c)c.onclick=function(){step=0;render()}}
