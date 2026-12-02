
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcDCA(){
  var PMT=+document.getElementById('monthly').value||0, r=(+document.getElementById('ret').value||0)/100;
  var t=+document.getElementById('years').value||0;
  if(PMT<=0||t<=0){alert('Enter a monthly amount and years.');return;}
  var n=12, f=Math.pow(1+r/n, n*t), fv=r>0 ? PMT*(f-1)/(r/n) : PMT*n*t;
  var paid=PMT*n*t;
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">It grows to: <b>$'+Number(fv.toFixed(0)).toLocaleString()+'</b></p>You invest <b>$'+paid.toLocaleString()+'</b> over '+t+' years at '+((r*100).toFixed(1))+'% average return.<br>Growth: <b>$'+Number((fv-paid).toFixed(0)).toLocaleString()+'</b><br><span class="muted">DCA means buying every month whatever the price — no timing needed.</span>';
  document.getElementById('out').style.display='block';
}
