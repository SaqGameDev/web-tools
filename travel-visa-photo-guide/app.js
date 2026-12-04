
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var PHOTO={USA:'2x2 inches (51x51 mm), white background, taken in the last 6 months.', UK:'45x35 mm, light grey or cream background, no smile with teeth showing.', Schengen:'35x45 mm, light background, head 70-80% of the photo.', India:'2x2 inches (51x51 mm), white background, no glasses.', China:'33x48 mm, white background, no hat or glasses.'};
function photoRules(country){return PHOTO[country];}
function showPhotoRules(){
  var country=document.getElementById('country').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">VISA PHOTO — '+country+'</h3><p>'+photoRules(country)+'</p>';
  document.getElementById('out').style.display='block';
}
