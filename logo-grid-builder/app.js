
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildLogoGrid(){
  var brand=document.getElementById('brand').value.trim()||'Brand';
  var color=document.getElementById('color').value;
  var n=parseInt(document.getElementById('grid').value,10);
  var mid=Math.floor(n/2);
  var cells='';
  for(var r=0;r<n;r++){for(var c=0;c<n;c++){
    var centre=(r===mid&&c===mid);
    cells+='<div style="border:1px solid #ccc;aspect-ratio:1;display:flex;align-items:center;justify-content:center;'+(centre?'background:'+color+';color:#fff;font-weight:bold':'')+'">'+(centre?brand:'')+'</div>';
  }}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">LOGO GRID — '+brand+' ('+n+' x '+n+')</h3>'
    +'<div style="display:grid;grid-template-columns:repeat('+n+',1fr);gap:4px;max-width:320px">'+cells+'</div>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
