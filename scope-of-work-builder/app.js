
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildSOW(){
  var inc=document.getElementById('inc').value.split('\n').filter(function(l){return l.trim();});
  var exc=document.getElementById('exc').value.split('\n').filter(function(l){return l.trim();});
  document.getElementById('preview').innerHTML='<h3>SCOPE OF WORK — '+document.getElementById('proj').value+'</h3><p><b>Client:</b> '+(document.getElementById('client').value||'—')+'<br><b>Price:</b> <span style="font-size:20px"><b>$'+(+document.getElementById('price').value||0).toLocaleString([],{minimumFractionDigits:2,maximumFractionDigits:2})+'</b></span><br><b>Delivery:</b> '+(document.getElementById('due').value||'—')+'</p><h3>Included</h3>'+inc.map(function(x){return '<p>• '+x+'</p>';}).join('')+'<h3>NOT included</h3>'+(exc.map(function(x){return '<p>• '+x+'</p>';}).join('')||'<p class="muted">Nothing listed.</p>')+'<p class="muted">Anything not listed above is extra work and charged separately.</p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
