
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function fileSizeMB(minutes, mbps){return Math.round(minutes*60*mbps/8*10)/10;}
function estimateSize(){
  var mins=parseFloat(document.getElementById('mins').value);
  var mbps=parseFloat(document.getElementById('bitrate').value);
  if(isNaN(mins)||isNaN(mbps)){alert('Enter a duration and a bitrate.');return;}
  var mb=fileSizeMB(mins, mbps);
  document.getElementById('out').innerHTML='<h3>FILE SIZE</h3><p style="font-size:24px">'+mins+' minutes at '+mbps+' Mbps = about <b>'+m(mb,1)+' MB</b> ('+m(Math.round(mb/1024*100)/100,2)+' GB).</p>';
  document.getElementById('out').style.display='block';
}
