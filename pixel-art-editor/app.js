
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var PIXEL={size:8, cells:{}};
function buildPixelGrid(){
  PIXEL.size=parseInt(document.getElementById('size').value,10);
  PIXEL.cells={};
  renderPixelGrid();
}
function paintCell(i){
  var color=document.getElementById('color').value;
  if(PIXEL.cells[i]===color)delete PIXEL.cells[i]; else PIXEL.cells[i]=color;
  renderPixelGrid();
}
function pixelCount(){return Object.keys(PIXEL.cells).length;}
function renderPixelGrid(){
  var n=PIXEL.size;
  var cells='';
  for(var i=0;i<n*n;i++){
    var c=PIXEL.cells[i]||'#ffffff';
    cells+='<div onclick="paintCell('+i+')" style="background:'+c+';border:1px solid #ddd;aspect-ratio:1;cursor:pointer"></div>';
  }
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PIXEL ART — '+n+' x '+n+' ('+pixelCount()+' painted)</h3>'
    +'<div style="display:grid;grid-template-columns:repeat('+n+',1fr);gap:1px;max-width:320px">'+cells+'</div>';
  document.getElementById('out').style.display='block';
}
function exportPixelArt(){
  var n=PIXEL.size;
  var rows=[];
  for(var r=0;r<n;r++){var row='';
    for(var c=0;c<n;c++){row+=PIXEL.cells[r*n+c]?'#':'.';}
    rows.push(row);}
  document.getElementById('out').innerHTML='<h3>PIXEL ART — exported</h3><pre>'+rows.join('\n')+'</pre><p>'+pixelCount()+' painted cells.</p>';
  document.getElementById('out').style.display='block';
}
buildPixelGrid();
