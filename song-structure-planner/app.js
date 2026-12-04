
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function SS(){try{return JSON.parse(localStorage.getItem('wt_song')||'[]');}catch(e){return [];}}
function m(v,a,b){return v.toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function songTotalBars(sections){return sections.reduce(function(n,s){return n+s.bars;},0);}
function addSection(){var bars=parseFloat(document.getElementById('bars').value);
  if(!bars){alert('Enter the number of bars.');return;}
  var a=SS(); a.push({name:document.getElementById('section').value, bars:bars});
  localStorage.setItem('wt_song', JSON.stringify(a));
  renderSong();}
function clearSong(){if(confirm('Clear the whole song?')){localStorage.removeItem('wt_song'); renderSong();}}
function renderSong(){var a=SS();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SONG STRUCTURE — '+m(songTotalBars(a),0,1)+' bars total</h3>'
    +a.map(function(s,i){return '<p>'+(i+1)+'. '+s.name+' — '+s.bars+' bars</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderSong();
