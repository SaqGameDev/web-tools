
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function LO(){try{return JSON.parse(localStorage.getItem('wt_leftovers')||'[]');}catch(e){return [];}}
function ageDays(dateStr, todayStr){var d=new Date(dateStr), t=todayStr?new Date(todayStr):new Date(); return Math.round((t-d)/86400000);}
function addLeftover(){var dish=document.getElementById('dish').value.trim();
  var cooked=document.getElementById('cooked').value;
  if(!dish||!cooked){alert('Enter a dish and the date cooked.');return;}
  var a=LO(); a.push({dish:dish, cooked:cooked});
  localStorage.setItem('wt_leftovers', JSON.stringify(a));
  document.getElementById('dish').value=''; renderLeftovers();}
function clearLeftovers(){if(confirm('Clear all leftovers?')){localStorage.removeItem('wt_leftovers'); renderLeftovers();}}
function renderLeftovers(){var a=LO();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">LEFTOVERS — '+a.length+' dish(es)</h3>'
    +a.map(function(l){var age=ageDays(l.cooked); return '<p>'+l.dish+' — cooked '+l.cooked+' ('+age+' day(s) ago)'+(age>=3?' — <b>eat today or throw it out</b>':'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderLeftovers();
