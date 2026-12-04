
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function ST(){try{return JSON.parse(localStorage.getItem('wt_setlist')||'[]');}catch(e){return [];}}
function setTotal(songs){return songs.reduce(function(n,s){return n+s.mins;},0);}
function addSetSong(){var song=document.getElementById('song').value.trim();
  var mins=parseFloat(document.getElementById('mins').value);
  if(!song||!mins){alert('Enter a song and minutes.');return;}
  var a=ST(); a.push({song:song, mins:mins});
  localStorage.setItem('wt_setlist', JSON.stringify(a));
  document.getElementById('song').value=''; document.getElementById('mins').value=''; renderSetlist();}
function clearSetlist(){if(confirm('Clear the whole setlist?')){localStorage.removeItem('wt_setlist'); renderSetlist();}}
function renderSetlist(){var a=ST();
  var band=document.getElementById('band').value.trim()||'Band';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SETLIST — '+band+' ('+setTotal(a)+' min total)</h3>'
    +a.map(function(s,i){return '<p>'+(i+1)+'. '+s.song+' — '+s.mins+' min</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderSetlist();
