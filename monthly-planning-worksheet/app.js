
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildMonth(){
  var month=document.getElementById('month').value||'';
  var goals=document.getElementById('goals').value.split('\n').filter(function(x){return x.trim();});
  var dates=document.getElementById('dates').value.split('\n').filter(function(x){return x.trim();});
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">PLAN FOR '+month+'</h3>'
    +'<p><b>Goals:</b></p>'+goals.map(function(x,i){return '<p>'+(i+1)+'. '+x.trim()+'</p>';}).join('')
    +'<p><b>Key dates:</b></p>'+dates.map(function(x){return '<p>• '+x.trim()+'</p>';}).join('');
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
