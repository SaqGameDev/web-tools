
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function pdfText(title, body){
  return title+'\n\n'+body;
}
function makeTextPdf(){
  var title=document.getElementById('title').value.trim();
  var body=document.getElementById('text').value.trim();
  if(!title||!body){alert('Fill in title and text.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+title+'</h3><p>'+body.replace(/\n/g,'<br>')+'</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
