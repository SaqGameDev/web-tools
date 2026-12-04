
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcResize(origW, origH, targetW){var h=Math.round(origH*targetW/origW); return {w:targetW, h:h};}
function resizeImage(){
  var file=document.getElementById('file').files&&document.getElementById('file').files[0];
  if(!file){alert('Choose an image first.');return;}
  var targetW=parseInt(document.getElementById('width').value,10)||800;
  var img=new Image();
  img.onload=function(){
    var dims=calcResize(img.width, img.height, targetW);
    var canvas=document.createElement('canvas'); canvas.width=dims.w; canvas.height=dims.h;
    var ctx=canvas.getContext('2d'); ctx.drawImage(img,0,0,dims.w,dims.h);
    var link=document.createElement('a'); link.download='resized-'+file.name; link.href=canvas.toDataURL('image/png'); link.click();
    document.getElementById('out').innerHTML='<h3>RESIZED</h3><p style="font-size:24px;font-weight:700">'+img.width+'x'+img.height+' → '+dims.w+'x'+dims.h+'</p><p>Download started.</p>';
    document.getElementById('out').style.display='block';
  };
  img.src=URL.createObjectURL(file);
}
