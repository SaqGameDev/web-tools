
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcRetire(){
  var age=+document.getElementById('age').value||0, rage=+document.getElementById('rage').value||0;
  var P=+document.getElementById('saved').value||0, PMT=+document.getElementById('contrib').value||0;
  var r=(+document.getElementById('ret').value||0)/100, t=rage-age;
  if(t<=0){alert('Retirement age must be after your current age.');return;}
  var n=12, f=Math.pow(1+r/n, n*t), fv=P*f + (r>0 ? PMT*(f-1)/(r/n) : PMT*n*t);
  var paid=P+PMT*n*t, monthly4=fv*0.04/12;
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">At age '+rage+' you will have: <b>$'+fv.toLocaleString('en-US',{maximumFractionDigits:0})+'</b></p>You contributed: $'+paid.toLocaleString('en-US',{maximumFractionDigits:0})+'<br>Growth: <b>$'+(fv-paid).toLocaleString('en-US',{maximumFractionDigits:0})+'</b><p style="font-size:20px;margin:8px 0 0">At a 4% yearly withdrawal, that pays about <b>$'+monthly4.toLocaleString('en-US',{maximumFractionDigits:0})+'/month</b> in retirement.</p>';
  document.getElementById('out').style.display='block';
}
