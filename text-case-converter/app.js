
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function toTitleCase(s){return s.toLowerCase().replace(/\b\w/g,function(c){return c.toUpperCase();});}
function toSentenceCase(s){return s.charAt(0).toUpperCase()+s.slice(1).toLowerCase();}
function convertCaseUI(){
  var s=document.getElementById('text').value;
  if(!s){alert('Fill in the text.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CASES</h3><p>UPPER: '+s.toUpperCase()+'</p><p>lower: '+s.toLowerCase()+'</p><p>Title: '+toTitleCase(s)+'</p><p>Sentence: '+toSentenceCase(s)+'</p>';
  document.getElementById('out').style.display='block';
}
