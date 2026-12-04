
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function remainingLife(boughtYear, lifespan, currentYear){return boughtYear+lifespan-currentYear;}
function calcLifespan(){
  var appliance=document.getElementById('appliance').value.trim()||'Appliance';
  var bought=parseInt(document.getElementById('bought').value,10);
  var lifespan=parseInt(document.getElementById('lifespan').value,10);
  if(isNaN(bought)||isNaN(lifespan)){alert('Enter a bought year and a lifespan.');return;}
  var year=new Date().getFullYear();
  var left=remainingLife(bought, lifespan, year);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">LIFESPAN — '+appliance+'</h3><p>Bought '+bought+', expected life '+lifespan+' years.</p><p>'+(left>0?'About <b>'+left+' year(s)</b> left.':left===0?'Due for replacement this year.':'Past its expected life by '+Math.abs(left)+' year(s) — budget for a replacement.')+'</p>';
  document.getElementById('out').style.display='block';
}
