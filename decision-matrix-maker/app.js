
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function scoreMatrix(){
  var w1=+document.getElementById('w1').value||0, w2=+document.getElementById('w2').value||0;
  if(w1+w2!==100){alert('Weights must add up to 100%.');return;}
  var a=+document.getElementById('a1').value*w1/100 + +document.getElementById('a2').value*w2/100;
  var b=+document.getElementById('b1').value*w1/100 + +document.getElementById('b2').value*w2/100;
  var an=document.getElementById('aName').value, bn=document.getElementById('bName').value;
  var winner=a>=b?an:bn;
  document.getElementById('out').innerHTML='<h3>'+an+': '+a.toFixed(1)+' / 10</h3><h3>'+bn+': '+b.toFixed(1)+' / 10</h3><p style="font-size:24px"><b>Best choice: '+winner+'.</b></p>';
  document.getElementById('out').style.display='block';
}
