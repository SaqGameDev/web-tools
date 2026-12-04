
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function jsonToCsv(json){
  var arr=JSON.parse(json);
  if(!Array.isArray(arr)||!arr.length){throw new Error('Paste a JSON array with at least one object.');}
  var headers=Object.keys(arr[0]);
  var lines=[headers.join(',')];
  arr.forEach(function(obj){lines.push(headers.map(function(h){return obj[h];}).join(','));});
  return lines.join('\n');
}
function convertJsonCsv(){
  var json=document.getElementById('input').value.trim();
  if(!json){alert('Paste a JSON array.');return;}
  try{
    document.getElementById('out').innerHTML='<h3 style="font-size:24px">CSV</h3><pre>'+jsonToCsv(json)+'</pre>';
  }catch(e){
    document.getElementById('out').innerHTML='<h3>ERROR</h3><p>'+e.message+'</p>';
  }
  document.getElementById('out').style.display='block';
}
