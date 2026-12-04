
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function patternCSS(type, c1, c2){
  if(type==='dots')return 'background-color:'+c2+';background-image:radial-gradient('+c1+' 2px, transparent 2px);background-size:20px 20px;';
  if(type==='stripes')return 'background:repeating-linear-gradient(45deg,'+c1+' 0 10px,'+c2+' 10px 20px);';
  if(type==='checker')return 'background:repeating-conic-gradient('+c1+' 0% 25%,'+c2+' 0% 50%);background-size:40px 40px;';
  return 'background:linear-gradient(135deg,'+c1+' 25%,transparent 25%) -10px 0,linear-gradient(225deg,'+c1+' 25%,transparent 25%) -10px 0,linear-gradient(315deg,'+c1+' 25%,transparent 25%),linear-gradient(45deg,'+c1+' 25%,transparent 25%);background-size:20px 20px;background-color:'+c2+';';
}
function genPattern(){
  var type=document.getElementById('pattern').value;
  var c1=document.getElementById('c1').value, c2=document.getElementById('c2').value;
  var css=patternCSS(type, c1, c2);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PATTERN — '+type+'</h3>'
    +'<div style="height:120px;border-radius:8px;'+css+'"></div>'
    +'<p><code>'+css.replace(/</g,'&lt;')+'</code></p>';
  document.getElementById('out').style.display='block';
}
