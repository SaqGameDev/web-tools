
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function HD(){try{return JSON.parse(localStorage.getItem('wt_headache')||'[]');}catch(e){return [];}}
function addHeadache(){var h=HD(); h.push({d:document.getElementById('date').value||new Date().toLocaleDateString(), p:+document.getElementById('pain').value||0, t:document.getElementById('trigger').value, dur:document.getElementById('dur').value||''});
  localStorage.setItem('wt_headache', JSON.stringify(h)); renderHD();}
function clearHeadaches(){if(confirm('Clear the whole log?')){localStorage.removeItem('wt_headache'); renderHD();}}
function renderHD(){var h=HD();
  var counts={}; h.forEach(function(x){counts[x.t]=(counts[x.t]||0)+1;});
  var top=Object.keys(counts).sort(function(a,b){return counts[b]-counts[a];})[0]||'—';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+h.length+' headache(s) logged — most common trigger: <b>'+top+'</b></h3>'
    +h.map(function(x){return '<p>'+x.d+' — pain '+x.p+'/10 — '+x.t+(x.dur?' ('+x.dur+'h)':'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderHD();
