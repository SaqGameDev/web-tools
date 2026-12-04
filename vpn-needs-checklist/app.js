
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function vpnNeed(count){
  if(count===0){return 'You likely do not need a VPN — save the money.';}
  if(count<=2){return 'A VPN could help, but it is not urgent.';}
  return 'You likely need a VPN — get a reputable one.';
}
function showVpnNeed(){
  var boxes=document.querySelectorAll('.vn');
  var count=0; boxes.forEach(function(b){if(b.checked)count++;});
  document.getElementById('out').innerHTML='<h3>VPN NEED</h3><p style="font-size:24px">'+count+' of 5 apply — '+vpnNeed(count)+'</p>';
  document.getElementById('out').style.display='block';
}
