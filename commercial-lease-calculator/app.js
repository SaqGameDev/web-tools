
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
  document.getElementById('out').innerHTML='Total monthly cost: <b>$'+total.toLocaleString()+'/mo</b> (rent $'+rent.toLocaleString()+' + extras $'+extra.toLocaleString()+')<br>Cost per sq ft: <b>$'+perSqFt.toFixed(2)+'/sq ft per year</b><br>Over '+years+' years you pay <b>$'+allIn.toLocaleString()+'</b> in total.';
  document.getElementById('out').style.display='block';
}
