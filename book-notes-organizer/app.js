
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function BN(){try{return JSON.parse(localStorage.getItem('wt_booknotes')||'[]');}catch(e){return [];}}
function addNote(){var b=document.getElementById('book').value.trim(), n=document.getElementById('note').value.trim();
  if(!b||!n){alert('Enter a book and a note.');return;}
  var a=BN(); a.push({b:b, p:document.getElementById('page').value||'', n:n});
  localStorage.setItem('wt_booknotes', JSON.stringify(a));
  document.getElementById('note').value=''; renderBN();}
function clearNotes(){if(confirm('Clear all notes?')){localStorage.removeItem('wt_booknotes'); renderBN();}}
function renderBN(){var a=BN();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+a.length+' note(s) saved</h3>'
    +a.map(function(x){return '<p><b>'+x.b+'</b>'+(x.p?' (p.'+x.p+')':'')+' — '+x.n+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderBN();
