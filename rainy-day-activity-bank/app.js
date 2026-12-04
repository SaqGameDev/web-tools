
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var ACTIVITIES={'rainy|3-5':'Puddle jumping in wellies, then hot chocolate.', 'rainy|5-7':'Build a blanket fort and read inside it.', 'rainy|8-10':'Bake cookies and decorate them.', 'cold|3-5':'Indoor treasure hunt with picture clues.', 'cold|5-7':'Make paper snowflakes and hang them.', 'cold|8-10':'Board game tournament, best of three.', 'indoor|3-5':'Playdough animals and a zoo.', 'indoor|5-7':'Draw a map of an imaginary island.', 'indoor|8-10':'Write and perform a short play.'};
function activityFor(weather, age){return ACTIVITIES[weather+'|'+age];}
function showActivity(){
  var age=document.getElementById('age').value;
  var weather=document.getElementById('weather').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">RAINY DAY ACTIVITY — age '+age+', '+weather+'</h3><p>'+activityFor(weather, age)+'</p>';
  document.getElementById('out').style.display='block';
}
