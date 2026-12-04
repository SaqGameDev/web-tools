
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var FORMS={haiku:'Haiku: 3 lines, 5-7-5 syllables.', limerick:'Limerick: 5 lines, AABBA rhyme.', sonnet:'Sonnet: 14 lines, usually ABAB CDCD EFEF GG.', free:'Free verse: no fixed form — follow the image.'};
function syllables(w){w=w.toLowerCase().replace(/[^a-z]/g,''); if(!w)return 0;
  var m=w.match(/[aeiouy]+/g); var n=m?m.length:0; if(w.endsWith('e'))n--; return Math.max(1,n);}
function checkPoem(){
  var form=document.getElementById('form').value;
  var line=document.getElementById('line').value.trim();
  var n=line.split(/\s+/).filter(Boolean).reduce(function(a,w){return a+syllables(w);},0);
  document.getElementById('out').innerHTML='<h3>'+FORMS[form]+'</h3>'
    +'<p style="font-size:24px">Your line has about <b>'+n+' syllable(s)</b>.</p>'
    +(form==='haiku'?'<p>Haiku lines need 5, then 7, then 5 syllables.</p>':'');
  document.getElementById('out').style.display='block';
}
