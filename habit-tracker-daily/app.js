
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function HB2(){try{return JSON.parse(localStorage.getItem('wt_habits_daily')||'[]');}catch(e){return [];}}
function todayStr(){return new Date().toISOString().slice(0,10);}
function addHabit(){var h=document.getElementById('habit').value.trim();
  if(!h){alert('Enter a habit.');return;}
  var b=HB2(); b.push({h:h, days:[]}); localStorage.setItem('wt_habits_daily', JSON.stringify(b));
  document.getElementById('habit').value=''; renderHB2();}
function clearHabits(){if(confirm('Clear all habits?')){localStorage.removeItem('wt_habits_daily'); renderHB2();}}
function streak(days){var s=0, d=new Date();
  while(days.indexOf(d.toISOString().slice(0,10))>=0){s++; d.setDate(d.getDate()-1);}
  return s;}
function renderHB2(){var b=HB2(), today=todayStr();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+b.length+' habit(s) — tick off today</h3>'
    +b.map(function(x,i){var done=x.days.indexOf(today)>=0;
      return '<p><label><input type="checkbox" class="hbc" data-i="'+i+'" style="width:auto" aria-label="Habit: '+x.h+'" '+(done?'checked':'')+'> '+x.h+' — '+x.days.length+' day(s) total, '+streak(x.days)+'-day streak</label></p>';}).join('');
  document.getElementById('out').style.display='block';
  document.querySelectorAll('.hbc').forEach(function(box){box.addEventListener('change',function(){var bb=HB2(); var idx=+box.getAttribute('data-i'); var d=bb[idx].days; var t=todayStr(); if(box.checked){if(d.indexOf(t)<0)d.push(t);}else{d=d.filter(function(x){return x!==t;});} bb[idx].days=d; localStorage.setItem('wt_habits_daily', JSON.stringify(bb)); renderHB2();});});
}
renderHB2();
