
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function checkSentence(){
  var text=document.getElementById('text').value;
  var issues=[];
  var sentences=text.split(/[.!?]+/).filter(function(s){return s.trim();});
  sentences.forEach(function(s){
    var words=s.trim().split(/\s+/).length;
    if(words>25)issues.push('Long sentence ('+words+' words) — split it in two.');
    if(/\b(was|were|is|are|been|being)\s+(\w+ed|thrown|written|broken|taken|given|made|done|seen|known|built|sent|left|kept|brought|caught|taught|bought|sold|found|heard|held|meant|paid|read|said|set|shut|spent|spoken|stolen|told|thought|understood|won|worn|chosen|driven|eaten|fallen|forgotten|frozen|hidden|proven|risen|shaken|shown|sung|torn|woken|beaten|bitten|blown|drawn|grown|flown)\b/i.test(s))issues.push('Possible passive voice — try an active verb.');
  });
  ['very','really','just','actually'].forEach(function(w){
    if(new RegExp('\\b'+w+'\\b','i').test(text))issues.push('Weak word found: "'+w+'" — cut it or strengthen the verb.');
  });
  if(!issues.length)issues.push('No stiffness found — clear and direct.');
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+issues.length+' note(s)</h3>'+issues.map(function(x){return '<p>• '+x+'</p>';}).join('');
  document.getElementById('out').style.display='block';
}
