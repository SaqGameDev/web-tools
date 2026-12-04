
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function BL(){try{return JSON.parse(localStorage.getItem('wt_boxlabels')||'[]');}catch(e){return [];}}
function addLabel(){var number=document.getElementById('number').value;
  var room=document.getElementById('room').value.trim();
  var contents=document.getElementById('contents').value.trim();
  if(!room||!contents){alert('Enter a room and contents.');return;}
  var a=BL(); a.push({number:number, room:room, contents:contents});
  localStorage.setItem('wt_boxlabels', JSON.stringify(a));
  document.getElementById('room').value=''; document.getElementById('contents').value=''; renderLabels();}
function clearLabels(){if(confirm('Clear all labels?')){localStorage.removeItem('wt_boxlabels'); renderLabels();}}
function renderLabels(){var a=BL();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">MOVING LABELS — '+a.length+' box(es)</h3>'
    +a.map(function(b){return '<p><b>BOX '+b.number+' — '+b.room+':</b> '+b.contents+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderLabels();
