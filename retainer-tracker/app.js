
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function RT(){try{return JSON.parse(localStorage.getItem('wt_retainer')||'[]');}catch(e){return [];}}
function logWork(){var h=+document.getElementById('whours').value||0;
  var t=document.getElementById('wtask').value.trim();
  if(!h||!t){alert('Enter a task and hours.');return;}
  var r=RT(); r.push({d:document.getElementById('wdate').value||new Date().toLocaleDateString(), t:t, h:h});
  localStorage.setItem('wt_retainer', JSON.stringify(r));
  document.getElementById('wtask').value=''; document.getElementById('whours').value=''; renderRT();}
function clearRet(){if(confirm('Reset the log for this month?')){localStorage.removeItem('wt_retainer'); renderRT();}}
function renderRT(){var r=RT(), used=r.reduce(function(s,x){return s+x.h;},0);
  var fmt=function(n){return n.toLocaleString([],{minimumFractionDigits:2,maximumFractionDigits:2});};
  var total=+document.getElementById('hours').value||0, rate=+document.getElementById('rate').value||0;
  var left=total-used, over=Math.max(0,used-total);
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">Left: <b>'+left.toFixed(1)+'h</b></p><p>Used: <b>'+used+'h</b> of '+total+'h</p>'
    +r.map(function(x){return '<p>'+x.d+' — '+x.t+' — '+x.h+'h</p>';}).join('')
    +(over>0?'<p><b>Overage: '+over.toFixed(1)+'h — bill $'+fmt(over*rate)+' extra.</b></p>':'<p class="muted">Within retainer — no overage.</p>');
  document.getElementById('out').style.display='block';}
renderRT();
