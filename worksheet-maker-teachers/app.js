
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildWorksheet(){
  var topic=document.getElementById('topic').value.trim()||'Topic';
  var count=parseInt(document.getElementById('count').value,10)||5;
  if(count<1)count=1; if(count>20)count=20;
  var type=document.getElementById('type').value;
  var rows='';
  for(var i=1;i<=count;i++){
    if(type==='Maths practice'){var a=2+i, b=3+i; rows+='<p>'+i+'. '+a+' x '+b+' = ______</p>';}
    else if(type==='Fill in the blank'){rows+='<p>'+i+'. ______________________ ('+topic+')</p>';}
    else{rows+='<p>'+i+'. '+topic+' — write your answer: ______________________</p>';}
  }
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">WORKSHEET — '+topic+' ('+type+')</h3><p>Name: ______________  Date: ______________</p>'+rows;
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
