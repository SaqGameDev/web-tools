
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function checkGrammar(){
  var text=document.getElementById('text').value;
  var issues=[];
  if(/  /.test(text))issues.push('Double spaces found — use one space.');
  var words=text.toLowerCase().match(/[a-z]+/g)||[];
  for(var i=1;i<words.length;i++){if(words[i]===words[i-1]){issues.push('Repeated word: "'+words[i]+'".'); break;}}
  if(/[.?!]\s+[a-z]/.test(text))issues.push('A sentence starts with a lowercase letter.');
  if(/\s[.,!?]/.test(text))issues.push('A space sits before a punctuation mark.');
  if(!issues.length)issues.push('No common slips found — good work.');
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+issues.length+' issue(s) found</h3>'+issues.map(function(x){return '<p>• '+x+'</p>';}).join('');
  document.getElementById('out').style.display='block';
}
