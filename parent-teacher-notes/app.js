
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function PT(){try{return JSON.parse(localStorage.getItem('wt_ptnotes')||'[]');}catch(e){return [];}}
function addMeetingNote(){var child=document.getElementById('child').value.trim();
  var notes=document.getElementById('notes').value.trim();
  if(!child||!notes){alert('Enter a child and what was agreed.');return;}
  var a=PT(); a.push({date:document.getElementById('date').value, child:child, notes:notes});
  localStorage.setItem('wt_ptnotes', JSON.stringify(a));
  document.getElementById('child').value=''; document.getElementById('notes').value=''; renderMeetingNotes();}
function clearMeetingNotes(){if(confirm('Clear all notes?')){localStorage.removeItem('wt_ptnotes'); renderMeetingNotes();}}
function renderMeetingNotes(){var a=PT();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PARENT-TEACHER NOTES — '+a.length+' note(s)</h3>'
    +a.map(function(n){return '<p><b>'+(n.date||'')+' — '+n.child+':</b> '+n.notes+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderMeetingNotes();
