
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function exifPresent(bytes){
  for(var i=0;i<bytes.length-5;i++){
    if(bytes[i]===0x45&&bytes[i+1]===0x78&&bytes[i+2]===0x69&&bytes[i+3]===0x66&&bytes[i+4]===0x00&&bytes[i+5]===0x00)return true;
  }
  return false;
}
function viewExif(){
  var file=document.getElementById('file').files&&document.getElementById('file').files[0];
  if(!file){alert('Choose a photo first.');return;}
  var reader=new FileReader();
  reader.onload=function(){
    var bytes=new Uint8Array(reader.result);
    var img=new Image();
    img.onload=function(){
      document.getElementById('out').innerHTML='<h3 style="font-size:24px">PHOTO INFO</h3>'
        +'<p><b>File:</b> '+file.name+'</p>'
        +'<p><b>Size:</b> '+Math.round(file.size/1024)+' KB</p>'
        +'<p><b>Type:</b> '+file.type+'</p>'
        +'<p><b>Dimensions:</b> '+img.width+' x '+img.height+'</p>'
        +'<p><b>EXIF data:</b> '+(exifPresent(bytes)?'Present — this photo carries camera data.':'Not found in the header.')+'</p>';
      document.getElementById('out').style.display='block';
    };
    img.src=URL.createObjectURL(file);
  };
  reader.readAsArrayBuffer(file.slice(0, 65536));
}
