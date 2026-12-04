
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function KK(){try{return JSON.parse(localStorage.getItem('wt_kidskit')||'[]');}catch(e){return [];}}
function totalMinutes(activities){return activities.reduce(function(n,a){return n+a.minutes;},0);}
function addKitActivity(){var activity=document.getElementById('activity').value.trim();
  var minutes=parseInt(document.getElementById('minutes').value,10);
  if(!activity||isNaN(minutes)){alert('Enter an activity and how many minutes it lasts.');return;}
  var a=KK(); a.push({activity:activity, minutes:minutes, age:document.getElementById('age').value.trim()});
  localStorage.setItem('wt_kidskit', JSON.stringify(a));
  document.getElementById('activity').value=''; renderKit();}
function clearKit(){if(confirm('Clear the kit?')){localStorage.removeItem('wt_kidskit'); renderKit();}}
function renderKit(){var a=KK();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">ENTERTAINMENT KIT — '+a.length+' activit(ies), '+totalMinutes(a)+' minutes of fun</h3>'
    +a.map(function(k){return '<p>'+k.activity+' — '+k.minutes+' min'+(k.age?' (ages '+k.age+')':'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderKit();
