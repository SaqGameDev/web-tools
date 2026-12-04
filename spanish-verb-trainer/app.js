
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var VERBS={hablar:{yo:'hablo', tu:'hablas', el:'habla', nosotros:'hablamos', vosotros:'habláis', ellos:'hablan'}, comer:{yo:'como', tu:'comes', el:'come', nosotros:'comemos', vosotros:'coméis', ellos:'comen'}, vivir:{yo:'vivo', tu:'vives', el:'vive', nosotros:'vivimos', vosotros:'vivís', ellos:'viven'}};
function conjugate(verb, pronoun){return VERBS[verb][pronoun];}
function checkVerb(){
  var verb=document.getElementById('verb').value;
  var pronoun=document.getElementById('pronoun').value;
  var answer=document.getElementById('answer').value.trim().toLowerCase();
  if(!answer){alert('Type your conjugation.');return;}
  var correct=conjugate(verb, pronoun);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SPANISH VERBS</h3><p>'+verb+' + '+pronoun+' = <b>'+correct+'</b>.</p><p>'+(answer===correct?'Correct! Well done.':'Not yet — the answer is '+correct+'.')+'</p>';
  document.getElementById('out').style.display='block';
}
