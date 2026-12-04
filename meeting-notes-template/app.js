
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function saveNotes(){var t=document.getElementById('title').value.trim();
  if(!t){alert('Enter a meeting title.');return;}
  var n={d:document.getElementById('date').value||'', t:t, a:document.getElementById('attendees').value, dec:document.getElementById('decisions').value, act:document.getElementById('actions').value};
  localStorage.setItem('wt_meeting_notes', JSON.stringify(n)); renderNotes();}
function clearNotes(){if(confirm('Clear the notes?')){localStorage.removeItem('wt_meeting_notes'); renderNotes();}}
function renderNotes(){var raw=localStorage.getItem('wt_meeting_notes');
  if(!raw){document.getElementById('preview').innerHTML='<h3>No notes saved yet.</h3>'; document.getElementById('preview').style.display='block'; document.getElementById('printBtn').style.display='none'; return;}
  var n=JSON.parse(raw);
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">'+n.t+' — '+n.d+'</h3><p><b>Attendees:</b> '+n.a+'</p><p><b>Decisions:</b> '+n.dec+'</p><p><b>Actions:</b> '+n.act+'</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';}
renderNotes();
