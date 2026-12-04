
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,a,b){return Number(v).toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function cleanCsv(csv){
  var lines=csv.split('\n').map(function(l){return l.trim();}).filter(function(l){return l;});
  return lines.join('\n');
}
function cleanCsvUI(){
  var csv=document.getElementById('input').value;
  if(!csv.trim()){alert('Paste some CSV.');return;}
  var cleaned=cleanCsv(csv);
  var before=csv.split('\n').length, after=cleaned.split('\n').length;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CLEANED CSV</h3><p>'+m(before,0,0)+' lines in, '+m(after,0,0)+' lines out.</p><pre>'+cleaned+'</pre>';
  document.getElementById('out').style.display='block';
}
