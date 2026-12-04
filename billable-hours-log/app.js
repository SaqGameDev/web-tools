
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(n){return n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});}
function BL(){try{return JSON.parse(localStorage.getItem('wt_billable')||'[]');}catch(e){return [];}}
function addBillable(){var h=+document.getElementById('hours').value||0, r=+document.getElementById('rate').value||0;
  var c=document.getElementById('client').value.trim();
  if(!h||!r||!c){alert('Enter client, hours and rate.');return;}
  var b=BL(); b.push({d:document.getElementById('date').value||new Date().toLocaleDateString(), c:c, h:h, r:r});
  localStorage.setItem('wt_billable', JSON.stringify(b));
  document.getElementById('hours').value=''; renderBL();}
function clearBillable(){if(confirm('Clear the whole log?')){localStorage.removeItem('wt_billable'); renderBL();}}
function renderBL(){var b=BL();
  var total=b.reduce(function(s,x){return s+x.h*x.r;},0);
  var hours=b.reduce(function(s,x){return s+x.h;},0);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+b.length+' entr'+(b.length===1?'y':'ies')+' — '+m(hours)+' hours — <b>$'+m(total)+' billable</b></h3>'
    +b.map(function(x){return '<p>'+x.d+' — '+x.c+' — '+x.h+'h × $'+m(x.r)+' = $'+m(x.h*x.r)+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderBL();
