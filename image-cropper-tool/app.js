
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function cropRect(w, h, aspect){
  var tw=w, th=Math.round(w/aspect);
  if(th>h){th=h; tw=Math.round(h*aspect);}
  return {x:Math.round((w-tw)/2), y:Math.round((h-th)/2), w:tw, h:th};
}
function cropImage(){
  var file=document.getElementById('file').files&&document.getElementById('file').files[0];
  if(!file){alert('Choose an image first.');return;}
  var aspect=parseFloat(document.getElementById('aspect').value);
  var img=new Image();
  img.onload=function(){
    var r=cropRect(img.width, img.height, aspect);
    var canvas=document.createElement('canvas'); canvas.width=r.w; canvas.height=r.h;
    var ctx=canvas.getContext('2d'); ctx.drawImage(img, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h);
    var link=document.createElement('a'); link.download='cropped-'+file.name; link.href=canvas.toDataURL('image/png'); link.click();
    document.getElementById('out').innerHTML='<h3>CROPPED</h3><p style="font-size:24px;font-weight:700">'+img.width+'x'+img.height+' → '+r.w+'x'+r.h+'</p><p>Download started.</p>';
    document.getElementById('out').style.display='block';
  };
  img.src=URL.createObjectURL(file);
}
