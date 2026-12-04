
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,a,b){return v.toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function tilesNeeded(area, tileSize, wastePct){return Math.ceil(area/tileSize*(1+wastePct/100));}
function calcTiles(){
  var area=parseFloat(document.getElementById('area').value);
  var tile=parseFloat(document.getElementById('tile').value);
  var waste=parseFloat(document.getElementById('waste').value);
  if(isNaN(area)||isNaN(tile)||tile<=0||isNaN(waste)){alert('Enter an area, a tile size and a waste allowance.');return;}
  var tiles=tilesNeeded(area, tile, waste);
  document.getElementById('out').innerHTML='<h3>TILE QUANTITY</h3><p style="font-size:24px">'+area+' m² at '+tile+' m² per tile plus '+waste+'% waste = <b>'+m(tiles,0,0)+' tiles</b>.</p>';
  document.getElementById('out').style.display='block';
}
