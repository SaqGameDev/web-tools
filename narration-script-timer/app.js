
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function narrationMinutes(words, wpm){return Math.round(words/wpm*10)/10;}
function calcNarration(){
  var text=document.getElementById('script').value.trim();
  if(!text){alert('Paste a script first.');return;}
  var words=text.split(/\s+/).filter(Boolean).length;
  var wpm=parseInt(document.getElementById('wpm').value,10)||150;
  var mins=narrationMinutes(words, wpm);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">NARRATION TIME</h3><p>'+words+' words at '+wpm+' wpm = about <b>'+mins+' minutes</b>.</p>';
  document.getElementById('out').style.display='block';
}
