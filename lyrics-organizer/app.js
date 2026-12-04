
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function LO(){try{return JSON.parse(localStorage.getItem('wt_lyrics')||'[]');}catch(e){return [];}}
function m(v,a,b){return v.toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function wordCount(text){return text.trim().split(/\s+/).filter(Boolean).length;}
function saveLyrics(){var title=document.getElementById('title').value.trim();
  var lyrics=document.getElementById('lyrics').value.trim();
  if(!title||!lyrics){alert('Enter a title and lyrics.');return;}
  var a=LO(); a.push({title:title, lyrics:lyrics});
  localStorage.setItem('wt_lyrics', JSON.stringify(a));
  document.getElementById('title').value=''; document.getElementById('lyrics').value=''; renderLyrics();}
function clearLyrics(){if(confirm('Clear all songs?')){localStorage.removeItem('wt_lyrics'); renderLyrics();}}
function renderLyrics(){var a=LO();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">LYRICS — '+a.length+' song(s)</h3>'
    +a.map(function(s){return '<p><b>'+s.title+'</b> — '+m(wordCount(s.lyrics),0,0)+' words</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderLyrics();
