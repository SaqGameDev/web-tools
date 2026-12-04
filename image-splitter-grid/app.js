
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function tileSize(w, h, rows, cols){return {tw:Math.floor(w/cols), th:Math.floor(h/rows)};}
function splitImage(){
  var file=document.getElementById('file').files&&document.getElementById('file').files[0];
  if(!file){alert('Choose a photo first.');return;}
  var rows=parseInt(document.getElementById('rows').value,10)||3;
  var cols=parseInt(document.getElementById('cols').value,10)||3;
  var img=new Image();
  img.onload=function(){
    var t=tileSize(img.width, img.height, rows, cols);
    for(var r=0;r<rows;r++){for(var c=0;c<cols;c++){
      var canvas=document.createElement('canvas'); canvas.width=t.tw; canvas.height=t.th;
      var ctx=canvas.getContext('2d'); ctx.drawImage(img, c*t.tw, r*t.th, t.tw, t.th, 0, 0, t.tw, t.th);
      var link=document.createElement('a'); link.download='tile-'+(r+1)+'-'+(c+1)+'.png'; link.href=canvas.toDataURL('image/png'); link.click();
    }}
    document.getElementById('out').innerHTML='<h3 style="font-size:24px">SPLIT</h3><p>'+img.width+'x'+img.height+' → '+rows+'x'+cols+' tiles of '+t.tw+'x'+t.th+'.</p><p>Downloads started.</p>';
    document.getElementById('out').style.display='block';
  };
  img.src=URL.createObjectURL(file);
}
