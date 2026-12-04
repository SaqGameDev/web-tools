
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function TJ(){try{return JSON.parse(localStorage.getItem('wt_journal')||'[]');}catch(e){return [];}}
function addJournal(){var date=document.getElementById('date').value;
  var note=document.getElementById('note').value.trim();
  if(!date||!note){alert('Enter a date and a highlight.');return;}
  var a=TJ(); a.push({date:date, note:note});
  localStorage.setItem('wt_journal', JSON.stringify(a));
  document.getElementById('note').value=''; renderJournal();}
function clearJournal(){if(confirm('Clear the journal?')){localStorage.removeItem('wt_journal'); renderJournal();}}
function renderJournal(){var a=TJ().sort(function(x,y){return x.date<y.date?-1:1;});
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">TRAVEL JOURNAL — '+a.length+' entr(ies)</h3>'
    +a.map(function(j){return '<p><b>'+j.date+':</b> '+j.note+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderJournal();
