
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function imagePdfPlan(title, count){
  return title+' — '+count+' image(s) in one PDF.';
}
function makeImagePdf(){
  var title=document.getElementById('title').value.trim();
  var input=document.getElementById('files');
  var files=input.files || [];
  if(!title||!files.length){alert('Fill in the title and pick at least one image.');return;}
  var names=[];
  for(var i=0;i<files.length;i++){names.push(files[i].name);}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">IMAGE PDF</h3><p>'+imagePdfPlan(title, files.length)+'</p><ol><li>'+names.join('</li><li>')+'</li></ol><p>Press Print and choose Save as PDF.</p>';
  document.getElementById('out').style.display='block';
}
