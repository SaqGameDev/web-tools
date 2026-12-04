
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function checkPlagiarism(){
  var text=document.getElementById('text').value;
  var issues=[];
  var quotes=(text.match(/"/g)||[]).length;
  if(quotes>0&&quotes%2!==0)issues.push('An odd number of quotation marks — a quote may be unclosed.');
  var sentences=text.split(/[.!?]+/).map(function(s){return s.trim().toLowerCase();}).filter(function(s){return s.length>20;});
  var seen={}, dups=0;
  sentences.forEach(function(s){if(seen[s])dups++; seen[s]=1;});
  if(dups)issues.push(dups+' repeated sentence(s) found — rewrite or quote them.');
  if(/according to|studies show|research says/i.test(text)&&!/\(\d{4}\)/.test(text))issues.push('You cite sources in words but add no year in brackets — add citations.');
  if(!issues.length)issues.push('No self-check issues found. Still cite every source you used.');
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+issues.length+' self-check note(s)</h3>'+issues.map(function(x){return '<p>• '+x+'</p>';}).join('');
  document.getElementById('out').style.display='block';
}
