
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function svgCode(shape, color, size){
  var half=size/2;
  var inner={
   circle:'<circle cx="'+half+'" cy="'+half+'" r="'+half+'" fill="'+color+'"/>',
   rect:'<rect x="0" y="0" width="'+size+'" height="'+size+'" fill="'+color+'"/>',
   triangle:'<polygon points="'+half+',0 '+size+','+size+' 0,'+size+'" fill="'+color+'"/>',
   star:'<polygon points="'+half+',0 '+(half*1.18)+','+(half*0.76)+' '+size+','+(half*0.76)+' '+(half*1.38)+','+(half*1.24)+' '+(half*1.62)+','+size+' '+half+','+(half*1.52)+' '+(half*0.38)+','+size+' '+(half*0.62)+','+(half*1.24)+' 0,'+(half*0.76)+' '+(half*0.82)+','+(half*0.76)+'" fill="'+color+'"/>',
   hexagon:'<polygon points="'+half+',0 '+size+','+(half*0.5)+' '+size+','+(half*1.5)+' '+half+','+size+' 0,'+(half*1.5)+' 0,'+(half*0.5)+'" fill="'+color+'"/>'};
  return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'" xmlns="http://www.w3.org/2000/svg">'+inner[shape]+'</svg>';
}
function genSVG(){
  var shape=document.getElementById('shape').value;
  var color=document.getElementById('color').value;
  var size=parseInt(document.getElementById('size').value,10)||100;
  var code=svgCode(shape, color, size);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SVG — '+shape+'</h3>'+code+'<p><code>'+code.replace(/</g,'&lt;')+'</code></p>';
  document.getElementById('out').style.display='block';
}
