
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function countWords(){
  function m(n,d){return n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
  var text=document.getElementById('text').value;
  var words=text.trim()?text.trim().split(/\s+/).length:0;
  var chars=text.length;
  var charsNoSpace=text.replace(/\s/g,'').length;
  var sentences=text.trim()?text.split(/[.!?]+/).filter(function(s){return s.trim();}).length:0;
  var paras=text.trim()?text.split(/\n+/).filter(function(s){return s.trim();}).length:0;
  var readMin=Math.ceil(words/200);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+m(words,0)+' words</h3>'
    +'<p>'+m(chars,0)+' characters ('+m(charsNoSpace,0)+' without spaces)</p>'
    +'<p>'+sentences+' sentence(s), '+paras+' paragraph(s)</p>'
    +'<p>Reading time: about '+readMin+' minute(s) at 200 words per minute.</p>';
  document.getElementById('out').style.display='block';
}
