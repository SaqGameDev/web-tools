
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function MB(){try{return JSON.parse(localStorage.getItem('wt_mood')||'[]');}catch(e){return [];}}
function addSwatch(){var note=document.getElementById('note').value.trim();
  var a=MB(); a.push({color:document.getElementById('color').value, note:note});
  localStorage.setItem('wt_mood', JSON.stringify(a));
  document.getElementById('note').value=''; renderBoard();}
function clearBoard(){if(confirm('Clear the whole board?')){localStorage.removeItem('wt_mood'); renderBoard();}}
function renderBoard(){var a=MB();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">MOOD BOARD — '+a.length+' swatch(es)</h3>'
    +'<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:360px">'
    +a.map(function(s){return '<div style="background:'+s.color+';aspect-ratio:1;border-radius:8px;display:flex;align-items:flex-end;padding:8px;color:#fff;font-size:12px">'+(s.note||'')+'</div>';}).join('')
    +'</div>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderBoard();
