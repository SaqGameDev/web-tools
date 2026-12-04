
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function MG(){try{return JSON.parse(localStorage.getItem('wt_migraine')||'[]');}catch(e){return [];}}
function addMigraine(){var m=MG(); m.push({d:document.getElementById('date').value||new Date().toLocaleDateString(), p:+document.getElementById('pain').value||0, a:document.getElementById('aura').value, med:document.getElementById('med').value, dur:document.getElementById('dur').value||''});
  localStorage.setItem('wt_migraine', JSON.stringify(m));
  document.getElementById('med').value=''; renderMG();}
function clearMigraines(){if(confirm('Clear the whole diary?')){localStorage.removeItem('wt_migraine'); renderMG();}}
function renderMG(){var m=MG();
  var avg=m.length?m.reduce(function(s,x){return s+x.p;},0)/m.length:0;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+m.length+' attack(s) logged — average pain <b>'+avg.toFixed(1)+'/10</b></h3>'
    +m.map(function(x){return '<p>'+x.d+' — pain '+x.p+'/10 — aura: '+x.a+(x.med?' — '+x.med:'')+(x.dur?' ('+x.dur+'h)':'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderMG();
