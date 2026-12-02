
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcEF(){
  var exp=+document.getElementById('exp').value||0, fund=+document.getElementById('fund').value||0;
  var save=+document.getElementById('save').value||0;
  if(exp<=0){alert('Enter your monthly expenses.');return;}
  var months=fund/exp;
  var t3=exp*3, t6=exp*6, t9=exp*9;
  var verdict=months>=6?'Strong — over 6 months covered.':months>=3?'Okay — 3 months covered. Aim for 6.':'Thin — under 3 months. Build this first.';
  var to6=save>0?Math.ceil(Math.max(0,t6-fund)/save):Infinity;
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">You can cover: <b>'+months.toFixed(1)+' months</b></p>'+verdict+'<br><br>3-month fund: <b>$'+t3.toLocaleString('en-US',{maximumFractionDigits:0})+'</b><br>6-month fund: <b>$'+t6.toLocaleString('en-US',{maximumFractionDigits:0})+'</b><br>9-month fund: <b>$'+t9.toLocaleString('en-US',{maximumFractionDigits:0})+'</b><br>'+(isFinite(to6)?'At $'+save+'/mo you reach 6 months in <b>'+to6+' months</b>.':'Enter a monthly saving amount to see your timeline.');
  document.getElementById('out').style.display='block';
}
