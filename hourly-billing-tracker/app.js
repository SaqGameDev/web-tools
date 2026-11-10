
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function HB(){try{return JSON.parse(localStorage.getItem('wt_hourly_bill')||'[]');}catch(e){return [];}}
function logBill(){var c=document.getElementById('client').value.trim(), t=document.getElementById('task').value.trim();
  var h=+document.getElementById('hours').value||0, r=+document.getElementById('rate').value||0;
  if(!c||!h||!r){alert('Enter a client, hours and rate.');return;}
  var b=HB(); b.push({c:c,t:t,h:h,r:r,d:new Date().toLocaleDateString()}); localStorage.setItem('wt_hourly_bill', JSON.stringify(b));
  document.getElementById('task').value=''; document.getElementById('hours').value=''; renderHB();}
function clearBill(){if(confirm('Clear all logged hours?')){localStorage.removeItem('wt_hourly_bill'); renderHB();}}
function renderHB(){var b=HB(), byClient={};
  b.forEach(function(x){byClient[x.c]=byClient[x.c]||{h:0,v:0}; byClient[x.c].h+=x.h; byClient[x.c].v+=x.h*x.r;});
  var total=Object.keys(byClient).reduce(function(s,c){return s+byClient[c].v;},0);
  document.getElementById('out').innerHTML='<h3>Unbilled total: <b>$'+total.toFixed(2)+'</b></h3>'
    +Object.keys(byClient).map(function(c){return '<p>'+c+': '+byClient[c].h+'h — $'+byClient[c].v.toFixed(2)+'</p>';}).join('')
    +'<hr>'+b.map(function(x){return '<p>'+x.d+' — '+x.c+' — '+x.t+' — '+x.h+'h × $'+x.r+' = $'+(x.h*x.r).toFixed(2)+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderHB();
