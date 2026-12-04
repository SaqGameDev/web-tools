
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcComm(){
  var rent=+document.getElementById('rent').value||0, sqft=+document.getElementById('sqft').value||0;
  var extra=+document.getElementById('extra').value||0, years=+document.getElementById('years').value||0;
  if(rent<=0||sqft<=0){alert('Enter rent and leased area.');return;}
  var total=rent+extra, perSqFt=total*12/sqft, allIn=total*12*years;
  var m=function(v){return v.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});};
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">Total monthly cost: $'+Math.round(total).toLocaleString()+'/mo</p><p>(rent $'+Math.round(rent).toLocaleString()+' + extras $'+Math.round(extra).toLocaleString()+')</p>Cost per sq ft: <b>$'+m(perSqFt)+'/sq ft per year</b><br>Over '+years+' years you pay <b>$'+Math.round(allIn).toLocaleString()+'</b> in total.';
  document.getElementById('out').style.display='block';
}
