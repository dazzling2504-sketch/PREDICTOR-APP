/* ===== data.js - state, constants and sample data (replace with API/database later) ===== */
var tab=0,sel=-1,user=null,step=0,ph="",evalRole="",fRole="All";
var S={rounds:3,gap:5,delay:3,notice:30,src:"portal",role:"Sales"};
var TABS=["Overview","Predict","Employees","Benefits"];
var funnel=[["Applied",120,100],["Screened",64,53],["Interviewed",31,26],["Offered",14,12],["Joined",10,8]];
var factors=[["Interview rounds",34],["Response delay",27],["Salary gap vs market",22],["Notice period",11],["Source of hire",6]];
var SRC={referral:-8,agency:-5,"walk-in":-3,portal:0};

/* What each role needs. titles = words that mark RELEVANT past work. */
var ROLE_REQ={
 "Sales Executive":{minYears:2,edu:["b.com","bba","mba","b.sc","diploma","degree"],skills:["communication","negotiation","crm","lead generation","english","customer service"],titles:["sales","business development","telecaller","marketing"]},
 "Accounts Assistant":{minYears:2,edu:["b.com","m.com","bba","mba","ca inter"],skills:["tally","gst","excel","accounting","invoicing","bank reconciliation"],titles:["account","billing","finance","bookkeep"]},
 "Technician":{minYears:3,edu:["iti","diploma","b.e","b.tech"],skills:["electrical","plc","maintenance","troubleshooting","safety","repair"],titles:["technician","maintenance","electrician","service engineer"]},
 "Admin":{minYears:2,edu:["b.com","b.a","bba","b.sc","diploma","degree"],skills:["ms office","excel","communication","data entry","record keeping","coordination"],titles:["admin","office","front desk","coordinator","receptionist"]}
};
/* Sample employees. exp dates are "YYYY-MM"; "present" = still working. */
var EMP=[
{id:"KT-1001",name:"Anjali Raman",gender:"Female",dob:"1996-04-12",phone:"9840011223",email:"anjali.r@example.com",address:"12, Gandhi Street, Guindy",city:"Chennai",marital:"Single",blood:"B+",emergency:"Raman K (Father) - 9840099881",type:"Full-time",dept:"Sales",desig:"Sales Executive",doj:"2023-06-01",salary:"₹24,000",manager:"Suresh Kumar",edu:"B.Com, University of Madras (2017)",certs:["Zoho CRM Fundamentals"],role:"Sales Executive",
 skills:["communication","negotiation","crm","lead generation","english","customer service"],
 exp:[{co:"Bright Mobiles",title:"Sales Associate",from:"2017-07",to:"2020-03",work:"Retail sales, customer service and upselling accessories"},{co:"InfraTech Services",title:"Business Development Executive",from:"2020-04",to:"2023-05",work:"Lead generation, CRM updates, negotiation with SME clients"},{co:"KTCC",title:"Sales Executive",from:"2023-06",to:"present",work:"Field sales and key accounts, referral programme"}]},
{id:"KT-1002",name:"Rahul Mehta",gender:"Male",dob:"1999-09-03",phone:"9884455667",email:"rahul.m@example.com",address:"45, Anna Nagar West",city:"Chennai",marital:"Single",blood:"O+",emergency:"Meena Mehta (Mother) - 9884400112",type:"Full-time",dept:"Accounts",desig:"Accounts Assistant",doj:"2025-01-15",salary:"₹17,500",manager:"Lakshmi N",edu:"B.Com, Loyola College (2020)",certs:["Tally Prime with GST"],role:"Accounts Assistant",
 skills:["tally","gst","excel","invoicing"],
 exp:[{co:"Sri Traders",title:"Billing Clerk",from:"2021-02",to:"2022-12",work:"Invoicing, GST returns and Tally entry"},{co:"KTCC",title:"Accounts Assistant",from:"2025-01",to:"present",work:"Accounting, payables and excel reporting"}]},
{id:"KT-1003",name:"Divya Subramani",gender:"Female",dob:"2002-11-21",phone:"9791122334",email:"divya.s@example.com",address:"8, Temple Road, Ambattur",city:"Chennai",marital:"Single",blood:"A+",emergency:"Subramani P (Father) - 9791100445",type:"Probation",dept:"Sales",desig:"Sales Trainee",doj:"2025-10-01",salary:"₹14,000",manager:"Suresh Kumar",edu:"BBA, Anna Adarsh College (2024)",certs:[],role:"Sales Executive",
 skills:["communication","english"],
 exp:[{co:"Campus Internship - Sun Foods",title:"Sales Intern",from:"2024-01",to:"2024-04",work:"Door-to-door sales survey"},{co:"KTCC",title:"Sales Trainee",from:"2025-10",to:"present",work:"Shadowing senior sales team"}]},
{id:"KT-1004",name:"Karthik Venkat",gender:"Male",dob:"1991-02-17",phone:"9962233445",email:"karthik.v@example.com",address:"22, Industrial Estate Road, Oragadam",city:"Kancheepuram",marital:"Married",blood:"AB+",emergency:"Priya Karthik (Spouse) - 9962200556",type:"Full-time",dept:"Maintenance",desig:"Senior Technician",doj:"2019-08-05",salary:"₹26,000",manager:"Ravi Shankar",edu:"Diploma in Electrical Engineering, GPT Chennai (2011)",certs:["PLC Programming Level 1","Industrial Safety"],role:"Technician",
 skills:["electrical","plc","maintenance","troubleshooting","safety","repair"],
 exp:[{co:"Apex Motors",title:"Electrician",from:"2011-07",to:"2015-05",work:"Electrical repair and wiring"},{co:"Delta Controls",title:"Maintenance Technician",from:"2015-06",to:"2019-07",work:"PLC troubleshooting and preventive maintenance"},{co:"KTCC",title:"Senior Technician",from:"2019-08",to:"present",work:"Plant maintenance, safety audits, repair"}]},
{id:"KT-1005",name:"Meera Nair",gender:"Female",dob:"1994-07-30",phone:"9710033221",email:"meera.n@example.com",address:"5, Lake View Apartments, T. Nagar",city:"Chennai",marital:"Married",blood:"O-",emergency:"Arun Nair (Spouse) - 9710044332",type:"Full-time",dept:"Operations",desig:"Office Administrator",doj:"2022-03-14",salary:"₹19,000",manager:"Lakshmi N",edu:"B.A. English, Stella Maris College (2015)",certs:["Advanced Excel"],role:"Admin",
 skills:["ms office","excel","communication","data entry","coordination"],
 exp:[{co:"City Hospital",title:"Front Desk Executive",from:"2015-08",to:"2019-06",work:"Reception, record keeping and coordination"},{co:"Wipro BPO",title:"Data Entry Operator",from:"2019-07",to:"2022-02",work:"Data entry and email support"},{co:"KTCC",title:"Office Administrator",from:"2022-03",to:"present",work:"Admin coordination, MS Office, vendor follow-up"}]},
{id:"KT-1006",name:"Imran Sheikh",gender:"Male",dob:"1998-12-05",phone:"9003311442",email:"imran.s@example.com",address:"31, Mount Road, Chennai",city:"Chennai",marital:"Single",blood:"B-",emergency:"Fatima Sheikh (Mother) - 9003322110",type:"Contract",dept:"Sales",desig:"Telecaller",doj:"2024-05-20",salary:"₹15,500",manager:"Suresh Kumar",edu:"Higher Secondary (2016)",certs:[],role:"Accounts Assistant",
 skills:["communication","excel"],
 exp:[{co:"CallPoint BPO",title:"Telecaller",from:"2017-01",to:"2024-04",work:"Outbound calling and lead follow-up"},{co:"KTCC",title:"Telecaller",from:"2024-05",to:"present",work:"Telesales and appointment setting"}]}
];
