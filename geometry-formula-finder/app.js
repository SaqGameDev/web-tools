
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function shapeArea(shape, m1, m2){
  if(shape==='circle')return Math.round(Math.PI*m1*m1*100)/100;
  if(shape==='rectangle')return Math.round(m1*m2*100)/100;
  return Math.round(0.5*m1*m2*100)/100;
}
function shapeFormula(shape){
  if(shape==='circle')return 'Area = π × r²';
  if(shape==='rectangle')return 'Area = length × width';
  return 'Area = ½ × base × height';
}
function calcArea(){
  var shape=document.getElementById('shape').value;
  var m1=parseFloat(document.getElementById('m1').value), m2=parseFloat(document.getElementById('m2').value);
  if(isNaN(m1)){alert('Enter the first measure.');return;}
  document.getElementById('out').innerHTML='<h3>GEOMETRY — '+shape+'</h3><p>'+shapeFormula(shape)+'</p><p style="font-size:24px">Area = <b>'+shapeArea(shape, m1, m2)+'</b></p>';
  document.getElementById('out').style.display='block';
}
