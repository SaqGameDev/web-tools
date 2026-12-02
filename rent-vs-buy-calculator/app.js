
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcRvB(){
  var rent=+document.getElementById('rent').value||0, price=+document.getElementById('hprice').value||0;
  var down=+document.getElementById('hdown').value||0, r=(+document.getElementById('hrate').value||0)/100/12;
  var n=(+document.getElementById('hyears').value||0)*12, stay=+document.getElementById('stay').value||0;
  var P=price-down, m=P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
  var months=stay*12, rentTotal=rent*months;
  var ownMonthly=m + price*0.01/12 + 150; // P&I + ~1% tax + $150 upkeep/insurance
  var bal=P; for(var i=0;i<months;i++){bal-= (m-bal*r);}
  var equity=down+(P-bal), buyTotal=ownMonthly*months-equity;
  var verdict=buyTotal<rentTotal?'Buying wins by $'+(rentTotal-buyTotal).toFixed(0)+' over '+stay+' years.':'Renting wins by $'+(buyTotal-rentTotal).toFixed(0)+' over '+stay+' years.';
  document.getElementById('out').innerHTML='Renting total: <b>$'+rentTotal.toFixed(0)+'</b><br>Buying total cost (after equity built): <b>$'+buyTotal.toFixed(0)+'</b><br>Monthly owning cost: $'+ownMonthly.toFixed(0)+' vs rent $'+rent+'<br><br><p style="font-size:19px;margin:12px 0 0"><b>'+verdict+'</b></p>';
  document.getElementById('out').style.display='block';
}
