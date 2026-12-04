
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function hydration(flourG, waterG){return Math.round(waterG/flourG*100);}
function calcHydration(){
  var flour=parseFloat(document.getElementById('flour').value);
  var water=parseFloat(document.getElementById('water').value);
  if(isNaN(flour)||isNaN(water)||flour<=0){alert('Enter flour and water.');return;}
  var pct=hydration(flour, water);
  document.getElementById('out').innerHTML='<h3>DOUGH HYDRATION</h3><p style="font-size:26px">'+water+' g water on '+flour+' g flour = <b>'+pct+'%</b>.</p><p>'+(pct<60?'Firm dough — good for beginners.':pct<=75?'Soft dough — the usual bread range.':'Very wet dough — sticky, but airy.')+'</p>';
  document.getElementById('out').style.display='block';
}
