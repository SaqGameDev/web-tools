
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var STORAGE={bread:'Room temperature in a bread box, about 3 days.', milk:'Fridge, use within 3 days of opening.', eggs:'Fridge, in the carton, up to 3 weeks.', 'cooked rice':'Fridge in a sealed container, eat within 2 days.', 'chicken (raw)':'Fridge on the bottom shelf, cook within 2 days.', tomatoes:'Room temperature, not the fridge, about 5 days.'};
function storageFor(food){return STORAGE[food];}
function showStorage(){
  var food=document.getElementById('food').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">STORAGE — '+food+'</h3><p>'+storageFor(food)+'</p>';
  document.getElementById('out').style.display='block';
}
