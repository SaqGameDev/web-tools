
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function AP(){try{return JSON.parse(localStorage.getItem('wt_appts')||'[]');}catch(e){return [];}}
function addAppt(){var n=document.getElementById('name').value.trim(), d=document.getElementById('date').value;
  if(!n||!d){alert('Enter an appointment and a date.');return;}
  var a=AP(); a.push({n:n, d:d, t:document.getElementById('time').value});
  localStorage.setItem('wt_appts', JSON.stringify(a));
  document.getElementById('name').value=''; renderAP();}
function clearAppts(){if(confirm('Clear all appointments?')){localStorage.removeItem('wt_appts'); renderAP();}}
function renderAP(){var a=AP().sort(function(x,y){return x.d<y.d?-1:1;});
  var now=new Date(); now.setHours(0,0,0,0);
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">'+a.length+' appointment(s)</h3>'
    +a.map(function(x){var days=Math.round((new Date(x.d+'T00:00:00')-now)/86400000);
      var status=days<0?'past':days===0?'today':days+' day(s) away';
      return '<p><b>'+x.d+' '+x.t+'</b> — '+x.n+' — '+status+'</p>';}).join('');
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderAP();
