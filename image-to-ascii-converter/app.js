
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var ASCII_RAMP='@%#*+=-:. ';
function brightnessToChar(v){var i=Math.floor(v/256*ASCII_RAMP.length); if(i>=ASCII_RAMP.length)i=ASCII_RAMP.length-1; return ASCII_RAMP[i];}
function convertAscii(){
  var file=document.getElementById('file').files&&document.getElementById('file').files[0];
  if(!file){alert('Choose a photo first.');return;}
  var w=parseInt(document.getElementById('width').value,10)||60;
  var img=new Image();
  img.onload=function(){
    var h=Math.round(img.height/img.width*w/2);
    var canvas=document.createElement('canvas'); canvas.width=w; canvas.height=h;
    var ctx=canvas.getContext('2d'); ctx.drawImage(img,0,0,w,h);
    var data=ctx.getImageData(0,0,w,h).data;
    var rows=[];
    for(var y=0;y<h;y++){var row='';
      for(var x=0;x<w;x++){var i=(y*w+x)*4; var b=Math.round(0.2126*data[i]+0.7152*data[i+1]+0.0722*data[i+2]); row+=brightnessToChar(b);}
      rows.push(row);}
    document.getElementById('out').innerHTML='<h3 style="font-size:24px">ASCII ART</h3><pre style="font-size:6px;line-height:1">'+rows.join('\n')+'</pre>';
    document.getElementById('out').style.display='block';
  };
  img.src=URL.createObjectURL(file);
}
