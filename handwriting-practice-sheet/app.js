
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function lineHeight(level){return {large:48, medium:32, small:20}[level];}
function buildSheet(){
  var level=document.getElementById('level').value;
  var words=document.getElementById('words').value.trim()||'cat dog sun';
  var h=lineHeight(level);
  var rows='';
  for(var i=0;i<5;i++)rows+='<div style="border-bottom:2px solid #999;height:'+h+'px;line-height:'+h+'px;font-size:'+Math.round(h*0.6)+'px;color:#888">'+words+'</div>';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">HANDWRITING SHEET — '+level+' lines ('+h+'px)</h3>'+rows;
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
