
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function GR(){try{return JSON.parse(localStorage.getItem('wt_growth')||'[]');}catch(e){return [];}}
function addGrowth(){var h=+document.getElementById('height').value||0, w=+document.getElementById('weight').value||0;
  if(!h||!w){alert('Enter height and weight.');return;}
  var g=GR(); g.push({d:document.getElementById('date').value||new Date().toLocaleDateString(), age:document.getElementById('age').value||'', h:h, w:w});
  localStorage.setItem('wt_growth', JSON.stringify(g)); renderGR();}
function clearGrowth(){if(confirm('Clear the whole growth log?')){localStorage.removeItem('wt_growth'); renderGR();}}
function renderGR(){var g=GR();
  var last=g.length?g[g.length-1]:null;
  document.getElementById('out').innerHTML='<h3>'+g.length+' measurement(s) logged</h3>'
    +(last?'<p style="font-size:24px">Latest: <b>'+last.h+' cm, '+last.w+' kg</b> at '+last.age+' months ('+last.d+')</p>':'')
    +g.map(function(x){return '<p>'+x.d+' — '+x.age+' mo — '+x.h+' cm, '+x.w+' kg</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderGR();
