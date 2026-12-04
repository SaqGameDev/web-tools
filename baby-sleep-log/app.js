
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function SL(){try{return JSON.parse(localStorage.getItem('wt_babysleep')||'[]');}catch(e){return [];}}
function sleepHours(start, end){var s=start.split(':'); var e=end.split(':'); var a=parseInt(s[0],10)*60+parseInt(s[1],10); var b=parseInt(e[0],10)*60+parseInt(e[1],10); if(b<=a)b+=1440; return Math.round((b-a)/60*10)/10;}
function addSleep(){var start=document.getElementById('start').value;
  var end=document.getElementById('end').value;
  if(!start||!end){alert('Enter bedtime and wake time.');return;}
  var a=SL(); a.push({start:start, end:end, hours:sleepHours(start, end)});
  localStorage.setItem('wt_babysleep', JSON.stringify(a)); renderSleep();}
function clearSleep(){if(confirm('Clear the log?')){localStorage.removeItem('wt_babysleep'); renderSleep();}}
function renderSleep(){var a=SL();
  var total=a.reduce(function(n,s){return n+s.hours;},0);
  var avg=a.length?Math.round(total/a.length*10)/10:0;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BABY SLEEP — '+a.length+' night(s), average '+avg+' hours</h3>'
    +a.map(function(s){return '<p>'+s.start+' to '+s.end+' — '+s.hours+' hours</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderSleep();
