
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function ST(){try{return JSON.parse(localStorage.getItem('wt_subs')||'[]');}catch(e){return [];}}
function findOverlap(subs){for(var i=0;i<subs.length;i++){for(var j=i+1;j<subs.length;j++){if(subs[i].start<subs[j].end&&subs[j].start<subs[i].end)return [i+1, j+1];}} return null;}
function addSubtitle(){var text=document.getElementById('text').value.trim();
  var start=parseFloat(document.getElementById('start').value);
  var end=parseFloat(document.getElementById('end').value);
  if(!text||isNaN(start)||isNaN(end)||end<=start){alert('Enter text and a valid time range.');return;}
  var a=ST(); a.push({text:text, start:start, end:end});
  localStorage.setItem('wt_subs', JSON.stringify(a));
  document.getElementById('text').value=''; renderSubs();}
function clearSubtitles(){if(confirm('Clear all subtitles?')){localStorage.removeItem('wt_subs'); renderSubs();}}
function renderSubs(){var a=ST();
  var overlap=findOverlap(a);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SUBTITLES — '+a.length+' line(s)</h3>'
    +(overlap?'<p><b>Overlap:</b> lines '+overlap[0]+' and '+overlap[1]+' overlap — fix the timings.</p>':'<p>No overlaps.</p>')
    +a.map(function(s,i){return '<p>'+(i+1)+'. ['+s.start+'s–'+s.end+'s] '+s.text+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderSubs();
