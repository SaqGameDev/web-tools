
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var SODIUM={'Grilled chicken salad':140, 'Lentil soup (no salt added)':90, 'Baked fish with lemon':180, 'Vegetable stir fry':220, 'Instant noodles':1500};
function m(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function sodiumVerdict(mg){if(mg<=140)return 'low sodium'; if(mg<=400)return 'moderate sodium'; return 'high sodium';}
function showSodium(){
  var meal=document.getElementById('meal').value;
  var mg=SODIUM[meal];
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">LOW SODIUM — '+meal+'</h3><p>About <b>'+m(mg,0)+' mg sodium</b> per serving — '+sodiumVerdict(mg)+'.</p>';
  document.getElementById('out').style.display='block';
}
