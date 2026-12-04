
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function filterCSS(name){return {none:'none', grayscale:'grayscale(100%)', sepia:'sepia(100%)', vivid:'saturate(150%) contrast(110%)', warm:'sepia(30%) saturate(130%)', cool:'hue-rotate(180deg) saturate(120%)'}[name]||'none';}
function applyFilter(){
  var file=document.getElementById('file').files&&document.getElementById('file').files[0];
  if(!file){alert('Choose a photo first.');return;}
  var name=document.getElementById('filter').value;
  var img=new Image();
  img.onload=function(){
    var canvas=document.createElement('canvas'); canvas.width=img.width; canvas.height=img.height;
    var ctx=canvas.getContext('2d'); ctx.filter=filterCSS(name); ctx.drawImage(img,0,0);
    var link=document.createElement('a'); link.download='filtered-'+file.name; link.href=canvas.toDataURL('image/png'); link.click();
    document.getElementById('out').innerHTML='<h3>FILTER APPLIED</h3><p style="font-size:24px;font-weight:700">Filter: '+name+'.</p><p>Download started.</p>';
    document.getElementById('out').style.display='block';
  };
  img.src=URL.createObjectURL(file);
}
