
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcReadTime(){
  function m(n,d){return n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
  var text=document.getElementById('text').value;
  var words=text.trim()?text.trim().split(/\s+/).length:(+document.getElementById('words').value||0);
  if(!words){alert('Paste text or enter a word count.');return;}
  function fmt(wpm){var m=words/wpm; return m<1?'under a minute':Math.ceil(m)+' min';}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+m(words,0)+' words</h3>'
    +'<p>Slow (150 wpm): <b>'+fmt(150)+'</b></p>'
    +'<p>Average (200 wpm): <b>'+fmt(200)+'</b></p>'
    +'<p>Fast (250 wpm): <b>'+fmt(250)+'</b></p>';
  document.getElementById('out').style.display='block';
}
