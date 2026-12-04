
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var MEANINGS={Aisha:'Alive, well, prosperous.', Ali:'High, noble, exalted.', Maryam:'Beloved, pure.', Muhammad:'Praised, praiseworthy.', Sara:'Princess, lady.', Musa:'Drawn out of the water.', Amara:'Eternal, unfading.', Adam:'Made from the earth.'};
function nameMeaning(name){return MEANINGS[name];}
function showMeaning(){
  var name=document.getElementById('name').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">NAME MEANING — '+name+'</h3><p>'+nameMeaning(name)+'</p>';
  document.getElementById('out').style.display='block';
}
