
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function MO(){try{return JSON.parse(localStorage.getItem('wt_mood')||'[]');}catch(e){return [];}}
function addMood(){var m=MO(); m.push({d:document.getElementById('date').value||new Date().toLocaleDateString(), mood:+document.getElementById('mood').value||3, n:document.getElementById('note').value});
  localStorage.setItem('wt_mood', JSON.stringify(m));
  document.getElementById('note').value=''; renderMO();}
function clearMood(){if(confirm('Clear the whole mood log?')){localStorage.removeItem('wt_mood'); renderMO();}}
function renderMO(){var m=MO();
  var avg=m.length?m.reduce(function(s,x){return s+x.mood;},0)/m.length:0;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+m.length+' day(s) logged — average mood <b>'+avg.toFixed(1)+'/5</b></h3>'
    +m.map(function(x){return '<p>'+x.d+' — '+x.mood+'/5'+(x.n?' — '+x.n:'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderMO();
