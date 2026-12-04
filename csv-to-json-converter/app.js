
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function csvToJson(csv){
  var rows=csv.trim().split('\n').map(function(r){return r.split(',').map(function(c){return c.trim();});});
  var headers=rows[0];
  return JSON.stringify(rows.slice(1).map(function(r){
    var obj={};
    headers.forEach(function(h,i){obj[h]=r[i]||'';});
    return obj;
  }), null, 2);
}
function convertCsvJson(){
  var csv=document.getElementById('input').value;
  if(!csv.trim()){alert('Paste some CSV.');return;}
  try{
    document.getElementById('out').innerHTML='<h3 style="font-size:24px">JSON</h3><pre>'+csvToJson(csv)+'</pre>';
  }catch(e){
    document.getElementById('out').innerHTML='<h3>ERROR</h3><p>'+e.message+'</p>';
  }
  document.getElementById('out').style.display='block';
}
