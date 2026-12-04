
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function AN(){try{return JSON.parse(localStorage.getItem('wt_audionotes')||'[]');}catch(e){return [];}}
function filterNotes(notes, cat){return cat==='all'?notes:notes.filter(function(n){return n.cat===cat;});}
function addNote(){var title=document.getElementById('title').value.trim();
  var secs=parseFloat(document.getElementById('secs').value);
  if(!title||!secs){alert('Enter a title and a length.');return;}
  var a=AN(); a.push({title:title, cat:document.getElementById('cat').value, secs:secs});
  localStorage.setItem('wt_audionotes', JSON.stringify(a));
  document.getElementById('title').value=''; document.getElementById('secs').value=''; renderNotes();}
function clearNotes(){if(confirm('Clear all notes?')){localStorage.removeItem('wt_audionotes'); renderNotes();}}
function renderNotes(){var a=AN();
  var cat=document.getElementById('filter').value;
  var shown=filterNotes(a, cat);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">AUDIO NOTES — '+shown.length+' of '+a.length+' shown</h3>'
    +shown.map(function(n){return '<p>'+n.title+' — '+n.cat+', '+n.secs+'s</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderNotes();
