
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function countChars(){
  var text=document.getElementById('text').value;
  var withSpace=text.length, noSpace=text.replace(/\s/g,'').length;
  var limit=+document.getElementById('limit').value||0;
  var line='<h3>'+withSpace.toLocaleString()+' characters</h3><p>'+noSpace.toLocaleString()+' without spaces.</p>';
  if(limit>0){line+='<p>'+(withSpace<=limit?'<b>'+(limit-withSpace)+' characters left.</b>':'<b>'+(withSpace-limit)+' characters over the limit.</b>')+'</p>';}
  document.getElementById('out').innerHTML=line;
  document.getElementById('out').style.display='block';
}
