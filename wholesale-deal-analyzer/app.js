
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function analyzeDeal(){
  var arv=+document.getElementById('arv').value||0, rehab=+document.getElementById('rehab').value||0;
  var fee=+document.getElementById('fee').value||0, ask=+document.getElementById('ask').value||0;
  if(arv<=0){alert('Enter the ARV.');return;}
  var m=function(v){return v.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});};
  var mao=arv*0.7-rehab-fee;
  var spread=mao-ask;
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">Maximum allowable offer: $'+m(mao)+'</p><p>(70% of $'+m(arv)+' = $'+m(arv*0.7)+' − rehab $'+m(rehab)+' − fee $'+m(fee)+')</p><p>Asking price: $'+m(ask)+'</p>'+(spread>=0?'<p><b>The deal works — $'+m(spread)+' of room below your max offer.</b></p>':'<p><b>The deal does not work — the ask is $'+m(Math.abs(spread))+' above your max offer. Offer $'+m(mao)+' or walk away.</b></p>');
  document.getElementById('out').style.display='block';
}
