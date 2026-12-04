
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function countStock(){
  var items=document.getElementById('items').value.split('\n').filter(function(l){return l.trim();}).map(function(l){
    var p=l.split('|').map(function(x){return x.trim();});
    return {n:p[0]||'Item', e:+p[1]||0, u:+p[2]||0};});
  var counted=document.getElementById('counted').value.split('\n').map(function(x){return +x.trim()||0;});
  var varValue=0, rows='';
  items.forEach(function(it,i){var c=counted[i]||0, v=c-it.e; varValue+=v*it.u;
    rows+='<tr><td>'+it.n+'</td><td>'+it.e+'</td><td>'+c+'</td><td>'+(v>0?'+':'')+v+'</td><td>$'+(v*it.u).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</td></tr>';});
  document.getElementById('preview').innerHTML='<h3>STOCK COUNT — '+new Date().toLocaleDateString()+'</h3><table><tr><th>Item</th><th>Expected</th><th>Counted</th><th>Variance</th><th>Value</th></tr>'+rows+'</table><p style="font-size:24px;margin:12px 0 0"><b>Total variance value: $'+varValue.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</b></p><p>'+(varValue<0?'(stock is short)':varValue>0?'(extra stock found)':'(perfect count)')+'</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
