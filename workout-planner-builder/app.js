
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var PLANS={
 strength:['Squats 3×8','Bench press 3×8','Deadlift 3×5','Overhead press 3×8','Rows 3×10','Plank 3×45s'],
 cardio:['Run 30 min easy','Intervals 8×1 min fast / 1 min slow','Cycle 45 min','Row 20 min steady','Walk 60 min brisk'],
 general:['Squats 3×10','Push-ups 3×12','Rows 3×10','Run 20 min','Plank 3×30s','Stretch 10 min']};
function buildWorkout(){
  var goal=document.getElementById('goal').value, days=Math.max(1,Math.min(6,+document.getElementById('days').value||3));
  var ex=PLANS[goal], names=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  var rows='';
  for(var d=0;d<days;d++){var focus=goal==='strength'?['Legs + push','Pull + core','Full body'][d%3]:goal==='cardio'?['Easy run','Intervals','Long session'][d%3]:['Full body','Cardio + core','Full body'][d%3];
    rows+='<p><b>'+names[d]+' — '+focus+':</b> '+ex.slice(0,4).join(' • ')+'</p>';}
  document.getElementById('preview').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">YOUR WEEK — '+goal.toUpperCase()+' ('+days+' days)</p>'+rows+'<p class="muted">Rest at least one day between hard sessions. Add weight or time a little each week.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
