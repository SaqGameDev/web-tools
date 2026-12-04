
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function EP(){try{return JSON.parse(localStorage.getItem('wt_episode')||'[]');}catch(e){return [];}}
function totalMinutes(segs){return segs.reduce(function(n,s){return n+s.min;},0);}
function addSegment(){var name=document.getElementById('segment').value.trim();
  var min=parseFloat(document.getElementById('minutes').value);
  if(!name||!min){alert('Enter a segment name and minutes.');return;}
  var a=EP(); a.push({name:name, min:min});
  localStorage.setItem('wt_episode', JSON.stringify(a));
  document.getElementById('segment').value=''; document.getElementById('minutes').value=''; renderEpisode();}
function clearEpisode(){if(confirm('Clear the whole episode?')){localStorage.removeItem('wt_episode'); renderEpisode();}}
function renderEpisode(){var a=EP();
  var title=document.getElementById('title').value.trim()||'Episode';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">EPISODE — '+title+' ('+totalMinutes(a)+' min total)</h3>'
    +a.map(function(s,i){return '<p>'+(i+1)+'. '+s.name+' — '+s.min+' min</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderEpisode();
