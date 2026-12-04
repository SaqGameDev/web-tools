
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcWater(){
  var kg=+document.getElementById('kg').value||0, extra=+document.getElementById('act').value||0;
  if(kg<=0){alert('Enter your bodyweight.');return;}
  var litres=kg*0.035+extra, glasses=litres/0.25;
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">Drink about <b>'+litres.toFixed(2)+' litres a day</b></p><p>that is roughly <b>'+Math.round(glasses)+' glasses</b> (250ml each).</p><span class="muted">Spread it through the day. Thirst, dark urine and headaches are signs you are behind.</span>';
  document.getElementById('out').style.display='block';
}
