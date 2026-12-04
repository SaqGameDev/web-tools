
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function IL(){try{return JSON.parse(localStorage.getItem('wt_instrument')||'[]');}catch(e){return [];}}
function m(v,a,b){return v.toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function logTotal(sessions){return sessions.reduce(function(n,s){return n+s.mins;},0);}
function addInstrument(){var mins=parseFloat(document.getElementById('mins').value);
  var inst=document.getElementById('inst').value.trim();
  if(!mins||!inst){alert('Enter an instrument and minutes.');return;}
  var a=IL(); a.push({inst:inst, mins:mins, piece:document.getElementById('piece').value.trim()});
  localStorage.setItem('wt_instrument', JSON.stringify(a));
  document.getElementById('piece').value=''; renderInstrument();}
function clearInstrument(){if(confirm('Clear the whole log?')){localStorage.removeItem('wt_instrument'); renderInstrument();}}
function renderInstrument(){var a=IL();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">INSTRUMENT PRACTICE — '+a.length+' session(s), '+m(logTotal(a),0,1)+' min total</h3>'
    +a.map(function(s){return '<p>'+s.inst+' — '+s.mins+' min: '+(s.piece||'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderInstrument();
