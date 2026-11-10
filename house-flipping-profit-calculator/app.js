
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcFlip(){
  var buy=+document.getElementById('buy').value||0, rehab=+document.getElementById('rehab').value||0;
  var hold=+document.getElementById('hold').value||0, sellPct=(+document.getElementById('sellpct').value||0)/100;
  var arv=+document.getElementById('arv').value||0;
  if(buy<=0||arv<=0){alert('Enter purchase price and ARV.');return;}
  var sellCost=arv*sellPct, totalCost=buy+rehab+hold+sellCost, profit=arv-totalCost;
  var roi=totalCost>0?profit/totalCost*100:0;
  document.getElementById('out').innerHTML='All-in cost: <b>$'+totalCost.toLocaleString()+'</b> (buy $'+buy.toLocaleString()+' + rehab $'+rehab.toLocaleString()+' + holding $'+hold.toLocaleString()+' + selling $'+sellCost.toLocaleString()+')<br>Sale price (ARV): $'+arv.toLocaleString()+'<br><b>Profit: $'+profit.toLocaleString()+' — ROI '+roi.toFixed(1)+'%</b><br>'+(profit>0?'<span class="muted">The flip makes money on these numbers. Double-check the ARV and rehab budget before you commit.</span>':'<b>This flip loses money on these numbers — walk away or renegotiate the price.</b>');
  document.getElementById('out').style.display='block';
}
