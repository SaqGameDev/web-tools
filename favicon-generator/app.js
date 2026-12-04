
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function faviconSizes(){return [16, 32, 48, 180];}
function makeFavicons(){
  var file=document.getElementById('file').files&&document.getElementById('file').files[0];
  if(!file){alert('Choose an image first.');return;}
  var img=new Image();
  img.onload=function(){
    var sizes=faviconSizes();
    sizes.forEach(function(s){
      var canvas=document.createElement('canvas'); canvas.width=s; canvas.height=s;
      var ctx=canvas.getContext('2d'); ctx.drawImage(img,0,0,s,s);
      var link=document.createElement('a'); link.download='favicon-'+s+'.png'; link.href=canvas.toDataURL('image/png'); link.click();
    });
    document.getElementById('out').innerHTML='<h3 style="font-size:24px">FAVICONS MADE</h3><p>Sizes: '+sizes.join(', ')+' px. Downloads started.</p>';
    document.getElementById('out').style.display='block';
  };
  img.src=URL.createObjectURL(file);
}
