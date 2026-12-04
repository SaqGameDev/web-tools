
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function VS(){try{return JSON.parse(localStorage.getItem('wt_visitors')||'[]');}catch(e){return [];}}
var VIS=[];
function addVisitor(){var n=document.getElementById('name').value.trim(), c=document.getElementById('contact').value.trim();
  if(!n){alert('Enter the visitor name.');return;}
  VIS=VS(); VIS.push({n:n,c:c,i:document.getElementById('interest').value,d:new Date().toLocaleString()});
  localStorage.setItem('wt_visitors', JSON.stringify(VIS));
  document.getElementById('name').value=''; document.getElementById('contact').value=''; renderVS();}
function clearVisitors(){if(confirm('Clear the whole sign-in sheet?')){localStorage.removeItem('wt_visitors'); renderVS();}}
function renderVS(){VIS=VS();
  var hot=VIS.filter(function(v){return v.i==='Very interested';}).length;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+VIS.length+' visitor(s) signed in — '+hot+' very interested</h3>'
    +VIS.map(function(v){return '<p>'+v.n+' — '+v.c+' — '+v.i+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('csvBtn').style.display=VIS.length?'inline-block':'none';}
function exportVisitors(){
  var csv='Name,Contact,Interest,Time\n'+VIS.map(function(v){return v.n.replace(/,/g,' ')+','+v.c.replace(/,/g,' ')+','+v.i+','+v.d;}).join('\n');
  var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'})); a.download='open-house-visitors.csv'; a.click();
}
renderVS();
