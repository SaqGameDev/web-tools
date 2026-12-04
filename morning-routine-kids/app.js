
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function MO(){try{return JSON.parse(localStorage.getItem('wt_morningroutine')||'[]');}catch(e){return [];}}
function addMorning(){var step=document.getElementById('step').value.trim();
  var time=document.getElementById('time').value;
  if(!step||!time){alert('Enter a time and a step.');return;}
  var a=MO(); a.push({time:time, step:step});
  localStorage.setItem('wt_morningroutine', JSON.stringify(a));
  document.getElementById('step').value=''; renderMorning();}
function clearMorning(){if(confirm('Clear the routine?')){localStorage.removeItem('wt_morningroutine'); renderMorning();}}
function renderMorning(){var a=MO().sort(function(x,y){return x.time<y.time?-1:1;});
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">MORNING ROUTINE — '+a.length+' step(s)</h3>'
    +a.map(function(s){return '<p><b>'+s.time+':</b> '+s.step+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderMorning();
