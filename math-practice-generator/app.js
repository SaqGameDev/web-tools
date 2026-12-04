
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function mathAnswer(a, b, op){if(op==='add')return a+b; if(op==='subtract')return a-b; if(op==='multiply')return a*b; return Math.round(a/b*100)/100;}
function opSymbol(op){return {add:'+', subtract:'-', multiply:'x', divide:'÷'}[op];}
function checkMath(){
  var a=parseFloat(document.getElementById('a').value);
  var b=parseFloat(document.getElementById('b').value);
  var answer=parseFloat(document.getElementById('answer').value);
  var op=document.getElementById('op').value;
  if(isNaN(a)||isNaN(b)||isNaN(answer)){alert('Enter both numbers and your answer.');return;}
  var correct=mathAnswer(a, b, op);
  document.getElementById('out').innerHTML='<h3>MATH PRACTICE</h3><p style="font-size:24px">'+a+' '+opSymbol(op)+' '+b+' = '+correct+'.</p><p>'+(answer===correct?'Correct! Well done.':'Not yet — the answer is '+correct+'. Try again.')+'</p>';
  document.getElementById('out').style.display='block';
}
function newQuestion(){
  var op=document.getElementById('op').value;
  var a=Math.floor(Math.random()*12)+1, b=Math.floor(Math.random()*12)+1;
  if(op==='divide'){a=a*b;}
  document.getElementById('a').value=a; document.getElementById('b').value=b; document.getElementById('answer').value='';
  document.getElementById('out').style.display='none';
}
