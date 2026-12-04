
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function SL(){try{return JSON.parse(localStorage.getItem('wt_singing')||'[]');}catch(e){return [];}}
function m(v,a,b){return v.toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function logTotal(sessions){return sessions.reduce(function(n,s){return n+s.mins;},0);}
function addSinging(){var mins=parseFloat(document.getElementById('mins').value);
  var what=document.getElementById('what').value.trim();
  if(!mins||!what){alert('Enter minutes and what you practised.');return;}
  var a=SL(); a.push({date:document.getElementById('date').value, mins:mins, what:what});
  localStorage.setItem('wt_singing', JSON.stringify(a));
  document.getElementById('what').value=''; renderSinging();}
function clearSinging(){if(confirm('Clear the whole log?')){localStorage.removeItem('wt_singing'); renderSinging();}}
function renderSinging(){var a=SL();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SINGING PRACTICE — '+a.length+' session(s), '+m(logTotal(a),0,1)+' min total</h3>'
    +a.map(function(s){return '<p>'+(s.date||'')+' — '+s.mins+' min: '+s.what+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderSinging();
