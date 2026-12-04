
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function collageCells(layout){return layout==='2x2'?4:layout==='3x3'?9:3;}
function collageCols(layout){return layout==='2x2'?2:layout==='3x3'?3:1;}
function buildCollage(){
  var layout=document.getElementById('layout').value;
  var color=document.getElementById('color').value;
  var n=collageCells(layout), cols=collageCols(layout);
  var cells='';
  for(var i=0;i<n;i++){cells+='<div style="background:'+color+';aspect-ratio:1;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:bold">Photo '+(i+1)+'</div>';}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">COLLAGE — '+layout+' ('+n+' photos)</h3>'
    +'<div style="display:grid;grid-template-columns:repeat('+cols+',1fr);gap:4px;max-width:360px">'+cells+'</div>';
  document.getElementById('out').style.display='block';
}
