
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function frameSize(w, h, cols, rows){return {fw:Math.floor(w/cols), fh:Math.floor(h/rows)};}
function splitSprites(){
  var file=document.getElementById('file').files&&document.getElementById('file').files[0];
  if(!file){alert('Choose a sprite sheet first.');return;}
  var cols=parseInt(document.getElementById('cols').value,10)||4;
  var rows=parseInt(document.getElementById('rows').value,10)||2;
  var img=new Image();
  img.onload=function(){
    var f=frameSize(img.width, img.height, cols, rows);
    for(var r=0;r<rows;r++){for(var c=0;c<cols;c++){
      var canvas=document.createElement('canvas'); canvas.width=f.fw; canvas.height=f.fh;
      var ctx=canvas.getContext('2d'); ctx.drawImage(img, c*f.fw, r*f.fh, f.fw, f.fh, 0, 0, f.fw, f.fh);
      var link=document.createElement('a'); link.download='frame-'+(r*cols+c+1)+'.png'; link.href=canvas.toDataURL('image/png'); link.click();
    }}
    document.getElementById('out').innerHTML='<h3 style="font-size:24px">SPLIT</h3><p>'+img.width+'x'+img.height+' → '+(rows*cols)+' frames of '+f.fw+'x'+f.fh+'.</p><p>Downloads started.</p>';
    document.getElementById('out').style.display='block';
  };
  img.src=URL.createObjectURL(file);
}
