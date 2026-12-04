
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function highToLow(highHours){return highHours*2;}
function lowToHigh(lowHours){return lowHours/2;}
function convertSlowCooker(){
  var high=parseFloat(document.getElementById('high').value);
  var low=parseFloat(document.getElementById('low').value);
  if(isNaN(high)&&isNaN(low)){alert('Enter hours on high or low.');return;}
  var text='';
  if(!isNaN(high))text+='<p style="font-size:24px">'+high+' hours on high = <b>'+highToLow(high)+' hours on low</b>.</p>';
  if(!isNaN(low))text+='<p>'+low+' hours on low = <b>'+lowToHigh(low)+' hours on high</b>.</p>';
  document.getElementById('out').innerHTML='<h3>SLOW COOKER</h3>'+text;
  document.getElementById('out').style.display='block';
}
