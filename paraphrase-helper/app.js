
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var SYN={rapid:'fast, quick', growth:'rise, increase', cities:'urban areas', increased:'raised, grew', demand:'need', housing:'homes, places to live', important:'key, vital', shows:'demonstrates, reveals', many:'numerous, lots of', use:'employ, apply'};
function helpParaphrase(){
  var text=document.getElementById('text').value.trim();
  if(!text){alert('Paste a sentence first.');return;}
  var words=text.toLowerCase().match(/[a-z]+/g)||[];
  var swaps=words.filter(function(w){return SYN[w];}).map(function(w){return '<p><b>'+w+'</b> → try: '+SYN[w]+'</p>';});
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">HOW TO PARAPHRASE THIS</h3>'
    +'<p>1. Change the sentence structure — start with a different part.</p>'
    +'<p>2. Swap key words for synonyms.</p>'
    +'<p>3. Keep the meaning exactly the same, then cite the source.</p>'
    +(swaps.length?'<p><b>Word swaps for your sentence:</b></p>'+swaps.join(''):'<p>No common swap words found — try restructuring the sentence instead.</p>');
  document.getElementById('out').style.display='block';
}
