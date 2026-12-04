
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function frameCSS(style, color){
  if(style==='classic')return 'border:12px solid '+color+';border-radius:4px;';
  if(style==='modern')return 'border:4px solid '+color+';border-radius:16px;';
  return 'border:16px solid #ffffff;border-bottom:48px solid #ffffff;border-radius:4px;box-shadow:0 4px 12px rgba(0,0,0,0.3);';
}
function makeFrame(){
  var file=document.getElementById('file').files&&document.getElementById('file').files[0];
  if(!file){alert('Choose a photo first.');return;}
  var style=document.getElementById('style').value;
  var color=document.getElementById('color').value;
  var url=URL.createObjectURL(file);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FRAMED PHOTO — '+style+'</h3>'
    +'<div style="display:inline-block;'+frameCSS(style, color)+'"><img src="'+url+'" style="display:block;max-width:320px"></div>';
  document.getElementById('out').style.display='block';
}
