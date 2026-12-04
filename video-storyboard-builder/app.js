
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function SB(){try{return JSON.parse(localStorage.getItem('wt_storyboard')||'[]');}catch(e){return [];}}
function boardDuration(scenes){return scenes.reduce(function(n,s){return n+s.dur;},0);}
function addScene(){var shot=document.getElementById('shot').value.trim();
  var dur=parseFloat(document.getElementById('dur').value);
  if(!shot||!dur){alert('Enter a shot and a duration.');return;}
  var a=SB(); a.push({shot:shot, dur:dur, desc:document.getElementById('desc').value.trim()});
  localStorage.setItem('wt_storyboard', JSON.stringify(a));
  document.getElementById('shot').value=''; document.getElementById('dur').value=''; document.getElementById('desc').value=''; renderBoard();}
function clearBoard(){if(confirm('Clear the whole board?')){localStorage.removeItem('wt_storyboard'); renderBoard();}}
function renderBoard(){var a=SB();
  var title=document.getElementById('title').value.trim()||'Video';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">STORYBOARD — '+title+' ('+boardDuration(a)+'s total)</h3>'
    +a.map(function(s,i){return '<p><b>Scene '+(i+1)+' — '+s.shot+' ('+s.dur+'s):</b> '+(s.desc||'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderBoard();
