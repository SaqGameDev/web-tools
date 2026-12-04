
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function prosCons(topic, pros, cons){
  return {topic:topic, pros:pros, cons:cons};
}
function makeProsCons(){
  var topic=document.getElementById('topic').value.trim();
  var pros=document.getElementById('pros').value.split(',').map(function(s){return s.trim();}).filter(function(s){return s;});
  var cons=document.getElementById('cons').value.split(',').map(function(s){return s.trim();}).filter(function(s){return s;});
  if(!topic||!pros.length||!cons.length){alert('Fill in decision, pros and cons.');return;}
  var d=prosCons(topic, pros, cons);
  var verdict=d.pros.length>d.cons.length ? 'More pros than cons.' : (d.cons.length>d.pros.length ? 'More cons than pros.' : 'Evenly split.');
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PROS AND CONS — '+d.topic+'</h3><p>Pros ('+d.pros.length+'): '+d.pros.join(', ')+'</p><p>Cons ('+d.cons.length+'): '+d.cons.join(', ')+'</p><p>'+verdict+'</p>';
  document.getElementById('out').style.display='block';
}
