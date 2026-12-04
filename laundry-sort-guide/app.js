
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var WASH={cotton:{temp:'warm (40°C)', cycle:'normal'}, wool:{temp:'cold (30°C)', cycle:'gentle / wool'}, silk:{temp:'cold (30°C)', cycle:'delicate'}, synthetic:{temp:'warm (40°C)', cycle:'normal'}, denim:{temp:'cold (30°C)', cycle:'normal, inside out'}};
function washSettings(fabric){return WASH[fabric];}
function showWash(){
  var fabric=document.getElementById('fabric').value;
  var s=washSettings(fabric);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">LAUNDRY — '+fabric+'</h3><p>Wash at '+s.temp+', '+s.cycle+' cycle.</p><p>Sort by colour first — whites, colours, darks.</p>';
  document.getElementById('out').style.display='block';
}
