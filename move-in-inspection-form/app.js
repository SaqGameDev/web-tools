
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildMoveIn(){
  var rows=document.getElementById('rooms').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {r:p[0]||'Room', c:p[1]||'', n:p[2]||''};});
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">MOVE-IN INSPECTION — '+new Date().toLocaleDateString()+'</h3><p><b>Tenant:</b> '+(document.getElementById('tenant').value||'—')+'<br><b>Property:</b> '+(document.getElementById('prop').value||'—')+'</p><table><tr><th>Room</th><th>Condition</th><th>Notes</th></tr>'
    +rows.map(function(x){return '<tr><td>'+x.r+'</td><td>'+x.c+'</td><td>'+x.n+'</td></tr>';}).join('')
    +'</table><p><br>Tenant signature: ______________________ &nbsp; Landlord signature: ______________________</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
