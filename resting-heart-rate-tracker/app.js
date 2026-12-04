
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function RH(){try{return JSON.parse(localStorage.getItem('wt_rhr')||'[]');}catch(e){return [];}}
function addRHR(){var b=+document.getElementById('bpm').value||0;
  if(!b){alert('Enter a heart rate.');return;}
  var r=RH(); r.push({d:document.getElementById('date').value||new Date().toLocaleDateString(), b:b});
  localStorage.setItem('wt_rhr', JSON.stringify(r));
  document.getElementById('bpm').value=''; renderRH();}
function clearRHR(){if(confirm('Clear the whole heart rate log?')){localStorage.removeItem('wt_rhr'); renderRH();}}
function renderRH(){var r=RH();
  var avg=r.length?r.reduce(function(s,x){return s+x.b;},0)/r.length:0;
  var trend=r.length>1?(r[r.length-1].b-r[0].b):0;
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">'+r.length+' reading(s) — average <b>'+avg.toFixed(1)+' bpm</b></p>'
    +(r.length>1?'<p>Trend: '+(trend>0?'+'+trend:'')+trend+' bpm since first reading.</p>':'')
    +r.map(function(x){return '<p>'+x.d+' — '+x.b+' bpm</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderRH();
