
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var STAINS={coffee:'Blot, rinse with cold water, then dish soap and cold water.', 'red wine':'Cover with salt, rinse with cold water, then white vinegar.', grass:'Rub in dish soap, soak in cold water, then wash normally.', ink:'Dab with rubbing alcohol on a cloth, then wash.', grease:'Cover with baking soda, brush off, then dish soap and hot water.', blood:'Rinse with cold water only — never hot — then soak in salt water.'};
function stainTreatment(stain){return STAINS[stain];}
function findStain(){
  var stain=document.getElementById('stain').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">STAIN — '+stain+'</h3><p>'+stainTreatment(stain)+'</p>';
  document.getElementById('out').style.display='block';
}
