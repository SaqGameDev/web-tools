
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function compareWarr(){
  var na=document.getElementById('na').value||'Plan A', nb=document.getElementById('nb').value||'Plan B';
  var ca=+document.getElementById('ca').value||0, cb=+document.getElementById('cb').value||0;
  var fa=+document.getElementById('fa').value||0, fb=+document.getElementById('fb').value||0;
  var sa=+document.getElementById('sa').value||0, sb=+document.getElementById('sb').value||0;
  var costA=ca/sa, costB=cb/sb;
  var m=function(v,a,b){return v.toLocaleString(undefined,{minimumFractionDigits:a,maximumFractionDigits:b});};
  document.getElementById('out').innerHTML='<b>'+na+':</b> $'+m(ca,2,2)+'/yr, $'+m(fa,2,2)+' per claim, '+sa+' systems — $'+m(costA,2,2)+' per system per year<br><b>'+nb+':</b> $'+m(cb,2,2)+'/yr, $'+m(fb,2,2)+' per claim, '+sb+' systems — $'+m(costB,2,2)+' per system per year<br><p style="font-size:24px;font-weight:700;margin:12px 0 4px">'+(costA<costB?na+' is cheaper per system covered.':costB<costA?nb+' is cheaper per system covered.':'Both cost the same per system.')+'</p><span class="muted">Read the fine print: some plans exclude old systems or cap each claim.</span>';
  document.getElementById('out').style.display='block';
}
