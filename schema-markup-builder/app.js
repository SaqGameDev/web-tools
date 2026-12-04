
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildSchema(name, type, desc){
  return JSON.stringify({'@context':'https://schema.org', '@type':type, name:name, description:desc}, null, 2);
}
function buildSchemaUI(){
  var name=document.getElementById('name').value.trim();
  var type=document.getElementById('type').value;
  var desc=document.getElementById('desc').value.trim();
  if(!name||!desc){alert('Fill in business name and description.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SCHEMA MARKUP (JSON-LD)</h3><pre>'+buildSchema(name, type, desc)+'</pre>';
  document.getElementById('out').style.display='block';
}
