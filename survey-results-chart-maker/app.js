
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function chartBars(answers){
  return answers.split(',').map(function(pair){
    var parts=pair.split(':');
    var label=parts[0].trim(), count=parseInt(parts[1],10)||0;
    var bar='';
    for(var i=0;i<count;i++){bar+='█';}
    return {label:label, count:count, bar:bar};
  });
}
function makeSurveyChart(){
  var question=document.getElementById('question').value.trim();
  var answers=document.getElementById('answers').value.trim();
  if(!question||!answers){alert('Fill in question and answers.');return;}
  var bars=chartBars(answers);
  var html='<h3 style="font-size:24px">CHART — '+question+'</h3>';
  bars.forEach(function(b){html+='<p>'+b.label+' ('+m(b.count,0)+') '+b.bar+'</p>';});
  document.getElementById('out').innerHTML=html;
  document.getElementById('out').style.display='block';
}
