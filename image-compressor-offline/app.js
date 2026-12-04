
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function qualityLabel(q){return q+'%';}
document.getElementById('quality').addEventListener('input', function(e){document.getElementById('qLabel').textContent=qualityLabel(e.target.value);});
function compressImage(){
  var file=document.getElementById('file').files&&document.getElementById('file').files[0];
  if(!file){alert('Choose an image first.');return;}
  var q=parseInt(document.getElementById('quality').value,10)/100;
  var img=new Image();
  img.onload=function(){
    var canvas=document.createElement('canvas'); canvas.width=img.width; canvas.height=img.height;
    var ctx=canvas.getContext('2d'); ctx.drawImage(img,0,0);
    var dataUrl=canvas.toDataURL('image/jpeg', q);
    var link=document.createElement('a'); link.download='compressed-'+file.name.replace(/\.[^.]+$/,'')+'.jpg'; link.href=dataUrl; link.click();
    var before=Math.round(file.size/1024), after=Math.round(dataUrl.length*3/4/1024);
    document.getElementById('out').innerHTML='<h3>COMPRESSED</h3><p style="font-size:24px;font-weight:700">About '+m(before,0)+' KB → about '+m(after,0)+' KB (estimated).</p><p>Download started.</p>';
    document.getElementById('out').style.display='block';
  };
  img.src=URL.createObjectURL(file);
}
