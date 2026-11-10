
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
  var mao=arv*0.7-rehab-fee;
  var spread=mao-ask;
  document.getElementById('out').innerHTML='Maximum allowable offer: <b>$'+mao.toLocaleString()+'</b> (70% of $'+arv.toLocaleString()+' = $'+(arv*0.7).toLocaleString()+' − rehab $'+rehab.toLocaleString()+' − fee $'+fee.toLocaleString()+')<br>Asking price: $'+ask.toLocaleString()+'<br>'+(spread>=0?'<b>The deal works — $'+spread.toLocaleString()+' of room below your max offer.</b>':'<b>The deal does not work — the ask is $'+Math.abs(spread).toLocaleString()+' above your max offer. Offer $'+mao.toLocaleString()+' or walk away.</b>');
  document.getElementById('out').style.display='block';
}
