
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcCollege(){
  var cost=+document.getElementById('cost').value||0, yrs=+document.getElementById('years').value||0;
  var inf=(+document.getElementById('inf').value||0)/100, cy=+document.getElementById('cyears').value||0;
  var saved=+document.getElementById('saved').value||0, r=(+document.getElementById('ret').value||0)/100;
  if(cost<=0||yrs<=0){alert('Enter a cost and years.');return;}
  var futureYearCost=cost*Math.pow(1+inf,yrs);
  var total=0; for(var i=0;i<cy;i++){total+=futureYearCost*Math.pow(1+inf,i);}
  var grown=saved*Math.pow(1+r,yrs);
  var need=Math.max(0,total-grown);
  var n=12, f=Math.pow(1+r/n,n*yrs), monthly=r>0 ? need/((f-1)/(r/n)) : need/(n*yrs);
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">Save <b>$'+Number(monthly.toFixed(2)).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'/month</b> from now</p>Cost when college starts: <b>$'+Number(futureYearCost.toFixed(0)).toLocaleString()+'/year</b><br>Total for '+cy+' years: <b>$'+Number(total.toFixed(0)).toLocaleString()+'</b><br>Your savings grow to: <b>$'+Number(grown.toFixed(0)).toLocaleString()+'</b><br>Still to fund: <b>$'+Number(need.toFixed(0)).toLocaleString()+'</b>';
  document.getElementById('out').style.display='block';
}
