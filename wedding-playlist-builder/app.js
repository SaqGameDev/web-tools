
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function WP(){try{return JSON.parse(localStorage.getItem('wt_weddinglist')||'[]');}catch(e){return [];}}
function addWeddingSong(){var song=document.getElementById('song').value.trim();
  if(!song){alert('Enter a song.');return;}
  var a=WP(); a.push({moment:document.getElementById('moment').value, song:song});
  localStorage.setItem('wt_weddinglist', JSON.stringify(a));
  document.getElementById('song').value=''; renderWedding();}
function clearWedding(){if(confirm('Clear the whole playlist?')){localStorage.removeItem('wt_weddinglist'); renderWedding();}}
function renderWedding(){var a=WP();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">WEDDING PLAYLIST — '+a.length+' song(s)</h3>'
    +a.map(function(s){return '<p><b>'+s.moment+':</b> '+s.song+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderWedding();
