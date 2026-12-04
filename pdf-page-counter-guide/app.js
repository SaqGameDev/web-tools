
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,a,b){return Number(v).toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function countPdfPages(text){
  var matches=text.match(/\/Type\s*\/Page[^s]/g);
  return matches?matches.length:0;
}
function countPdfUI(){
  var input=document.getElementById('file');
  var file=input.files && input.files[0];
  if(!file){alert('Pick a PDF first.');return;}
  var reader=new FileReader();
  reader.onload=function(){
    var count=countPdfPages(reader.result);
    document.getElementById('out').innerHTML='<h3>PDF PAGES</h3><p style="font-size:24px"><b>'+m(count,0,0)+' page(s)</b> counted in '+file.name+'.</p>';
    document.getElementById('out').style.display='block';
  };
  reader.readAsText(file);
}
