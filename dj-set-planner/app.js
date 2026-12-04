
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function DJ(){try{return JSON.parse(localStorage.getItem('wt_djset')||'[]');}catch(e){return [];}}
function sortByBpm(tracks){return tracks.slice().sort(function(a,b){return a.bpm-b.bpm;});}
function addTrack(){var track=document.getElementById('track').value.trim();
  var bpm=parseFloat(document.getElementById('bpm').value);
  if(!track||!bpm){alert('Enter a track and BPM.');return;}
  var a=DJ(); a.push({track:track, bpm:bpm, key:document.getElementById('key').value.trim()});
  localStorage.setItem('wt_djset', JSON.stringify(a));
  document.getElementById('track').value=''; document.getElementById('bpm').value=''; document.getElementById('key').value=''; renderSet();}
function sortSet(){var a=sortByBpm(DJ()); localStorage.setItem('wt_djset', JSON.stringify(a)); renderSet();}
function clearSet(){if(confirm('Clear the whole set?')){localStorage.removeItem('wt_djset'); renderSet();}}
function renderSet(){var a=DJ();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">DJ SET — '+a.length+' track(s)</h3>'
    +a.map(function(t,i){return '<p>'+(i+1)+'. '+t.track+' — '+t.bpm+' BPM'+(t.key?' ('+t.key+')':'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderSet();
