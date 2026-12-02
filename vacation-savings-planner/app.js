
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcVac(){
  var cost=+document.getElementById('cost').value||0, saved=+document.getElementById('saved').value||0;
  var months=+document.getElementById('months').value||0;
  if(cost<=0||months<=0){alert('Enter a trip cost and months.');return;}
  var left=Math.max(0,cost-saved), monthly=left/months;
  var date=new Date(); date.setMonth(date.getMonth()+months);
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">Save <b>$'+Number(monthly.toFixed(2)).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'/month</b> ($'+Number((monthly/4.33).toFixed(2)).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'/week)</p>Still to save: <b>$'+left.toLocaleString()+'</b><br>That gets you travelling by <b>'+date.toLocaleDateString([], {month:'long', year:'numeric'})+'</b> — debt-free.';
  document.getElementById('out').style.display='block';
}
