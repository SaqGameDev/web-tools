
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function watermarkXY(pos, w, h, tw){var m=20;
  if(pos==='bottom-right')return {x:w-tw-m, y:h-m};
  if(pos==='bottom-left')return {x:m, y:h-m};
  if(pos==='top-right')return {x:w-tw-m, y:m+20};
  return {x:Math.round((w-tw)/2), y:Math.round(h/2)};
}
function addWatermark(){
  var file=document.getElementById('file').files&&document.getElementById('file').files[0];
  if(!file){alert('Choose an image first.');return;}
  var text=document.getElementById('text').value.trim()||'© Watermark';
  var pos=document.getElementById('pos').value;
  var img=new Image();
  img.onload=function(){
    var canvas=document.createElement('canvas'); canvas.width=img.width; canvas.height=img.height;
    var ctx=canvas.getContext('2d'); ctx.drawImage(img,0,0);
    ctx.font='bold 24px sans-serif'; ctx.fillStyle='rgba(255,255,255,0.7)';
    var tw=ctx.measureText(text).width;
    var p=watermarkXY(pos, img.width, img.height, tw);
    ctx.fillText(text, p.x, p.y);
    var link=document.createElement('a'); link.download='watermarked-'+file.name; link.href=canvas.toDataURL('image/png'); link.click();
    document.getElementById('out').innerHTML='<h3 style="font-size:24px">WATERMARKED</h3><p>Text "'+text+'" at '+pos+'.</p><p>Download started.</p>';
    document.getElementById('out').style.display='block';
  };
  img.src=URL.createObjectURL(file);
}
