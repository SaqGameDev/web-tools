
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function quantizeColors(pixels, count){
  var map={};
  pixels.forEach(function(p){var k=p[0]+','+p[1]+','+p[2]; map[k]=(map[k]||0)+1;});
  var sorted=Object.keys(map).sort(function(a,b){return map[b]-map[a];}).slice(0, count);
  return sorted.map(function(k){var p=k.split(',').map(Number);
    return '#'+p.map(function(v){return v.toString(16).padStart(2,'0');}).join('').toUpperCase();});
}
function paletteFromPhoto(){
  var file=document.getElementById('file').files&&document.getElementById('file').files[0];
  if(!file){alert('Choose a photo first.');return;}
  var count=parseInt(document.getElementById('count').value,10)||5;
  var img=new Image();
  img.onload=function(){
    var canvas=document.createElement('canvas');
    var s=32; canvas.width=s; canvas.height=s;
    var ctx=canvas.getContext('2d'); ctx.drawImage(img,0,0,s,s);
    var data=ctx.getImageData(0,0,s,s).data;
    var pixels=[];
    for(var i=0;i<data.length;i+=4){pixels.push([data[i],data[i+1],data[i+2]]);}
    var cols=quantizeColors(pixels, count);
    document.getElementById('out').innerHTML='<h3 style="font-size:24px">PALETTE FROM PHOTO</h3>'
      +cols.map(function(c){return '<p><span style="display:inline-block;width:24px;height:24px;background:'+c+';border-radius:4px;vertical-align:middle"></span> '+c+'</p>';}).join('');
    document.getElementById('out').style.display='block';
  };
  img.src=URL.createObjectURL(file);
}
