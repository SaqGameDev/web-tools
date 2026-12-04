
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function formatMime(format){return {png:'image/png', jpeg:'image/jpeg', webp:'image/webp'}[format]||'image/png';}
function formatExt(format){return {png:'png', jpeg:'jpg', webp:'webp'}[format]||'png';}
function convertImage(){
  var file=document.getElementById('file').files&&document.getElementById('file').files[0];
  if(!file){alert('Choose an image first.');return;}
  var format=document.getElementById('format').value;
  var img=new Image();
  img.onload=function(){
    var canvas=document.createElement('canvas'); canvas.width=img.width; canvas.height=img.height;
    var ctx=canvas.getContext('2d'); ctx.drawImage(img,0,0);
    var link=document.createElement('a'); link.download='converted-'+file.name.replace(/\.[^.]+$/,'')+'.'+formatExt(format); link.href=canvas.toDataURL(formatMime(format)); link.click();
    document.getElementById('out').innerHTML='<h3>CONVERTED</h3><p style="font-size:24px;font-weight:700">Saved as '+format.toUpperCase()+'.</p><p>Download started.</p>';
    document.getElementById('out').style.display='block';
  };
  img.src=URL.createObjectURL(file);
}
