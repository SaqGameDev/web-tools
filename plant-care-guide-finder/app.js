
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var CARE={'snake plant':{light:'low to bright indirect', water:'every 2 weeks, let soil dry'}, pothos:{light:'low to bright indirect', water:'every 1 to 2 weeks'}, monstera:{light:'bright indirect', water:'every 1 to 2 weeks'}, 'spider plant':{light:'bright indirect', water:'every week'}, 'peace lily':{light:'low to medium indirect', water:'every week, keep soil moist'}, cactus:{light:'direct sun', water:'every 3 to 4 weeks, very little'}};
function plantCare(plant){return CARE[plant];}
function findCare(){
  var plant=document.getElementById('plant').value;
  var c=plantCare(plant);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PLANT CARE — '+plant+'</h3><p>Light: '+c.light+'.</p><p>Water: '+c.water+'.</p>';
  document.getElementById('out').style.display='block';
}
