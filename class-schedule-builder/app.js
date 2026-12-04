
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function CS(){try{return JSON.parse(localStorage.getItem('wt_classes')||'[]');}catch(e){return [];}}
function findClash(classes){for(var i=0;i<classes.length;i++){for(var j=i+1;j<classes.length;j++){if(classes[i].day===classes[j].day&&classes[i].time===classes[j].time)return [classes[i].cls, classes[j].cls];}} return null;}
function addClass(){var cls=document.getElementById('cls').value.trim();
  if(!cls){alert('Enter a class name.');return;}
  var a=CS(); a.push({cls:cls, day:document.getElementById('day').value, time:document.getElementById('time').value});
  localStorage.setItem('wt_classes', JSON.stringify(a));
  document.getElementById('cls').value=''; renderSchedule();}
function clearSchedule(){if(confirm('Clear the whole schedule?')){localStorage.removeItem('wt_classes'); renderSchedule();}}
function renderSchedule(){var a=CS();
  var clash=findClash(a);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CLASS SCHEDULE — '+a.length+' class(es)</h3>'
    +(clash?'<p><b>Clash:</b> '+clash[0]+' and '+clash[1]+' are at the same time — move one.</p>':'<p>No clashes.</p>')
    +a.map(function(c){return '<p>'+c.day+' '+c.time+': '+c.cls+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderSchedule();
