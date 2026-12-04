
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function IH(){try{return JSON.parse(localStorage.getItem('wt_rehab')||'[]');}catch(e){return [];}}
function addRehab(){var h=IH(); h.push({d:document.getElementById('date').value||new Date().toLocaleDateString(), p:+document.getElementById('pain').value||0, done:document.getElementById('done').value});
  localStorage.setItem('wt_rehab', JSON.stringify(h)); renderIH();}
function clearRehab(){if(confirm('Clear the whole recovery log?')){localStorage.removeItem('wt_rehab'); renderIH();}}
function renderIH(){var h=IH();
  var avg=h.length?h.reduce(function(s,x){return s+x.p;},0)/h.length:0;
  var done=h.filter(function(x){return x.done.indexOf('Yes')===0;}).length;
  var trend=h.length>1?(h[h.length-1].p-h[0].p):0;
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">'+h.length+' day(s) logged — average pain <b>'+avg.toFixed(1)+'/10</b> — '+done+' full rehab day(s)</h3>'
    +(h.length>1?'<p>Pain change since day one: '+(trend>0?'+'+trend:trend)+' points.</p>':'')
    +h.map(function(x){return '<p>'+x.d+' — pain '+x.p+'/10 — '+x.done+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderIH();
