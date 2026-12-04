
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function PT(){try{return JSON.parse(localStorage.getItem('wt_timeline')||'[]');}catch(e){return [];}}
function addMilestone(){var n=document.getElementById('name').value.trim(), d=document.getElementById('date').value;
  if(!n||!d){alert('Enter a milestone and a date.');return;}
  var a=PT(); a.push({n:n, d:d}); localStorage.setItem('wt_timeline', JSON.stringify(a));
  document.getElementById('name').value=''; renderPT();}
function clearMilestones(){if(confirm('Clear the whole timeline?')){localStorage.removeItem('wt_timeline'); renderPT();}}
function renderPT(){var a=PT().sort(function(x,y){return x.d<y.d?-1:1;});
  var span=a.length>1?Math.round((new Date(a[a.length-1].d)-new Date(a[0].d))/86400000):0;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+a.length+' milestone(s)'+(a.length>1?' — span '+Math.round(span).toLocaleString('en-US')+' days':'')+'</h3>'
    +a.map(function(x,i){return '<p>'+(i+1)+'. '+x.d+' — '+x.n+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderPT();
