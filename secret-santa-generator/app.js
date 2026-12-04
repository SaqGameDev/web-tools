
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function secretSanta(names){
  var receivers=names.slice();
  for(var i=receivers.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=receivers[i];receivers[i]=receivers[j];receivers[j]=t;}
  for(var k=0;k<names.length;k++){
    if(receivers[k]===names[k]){
      var swap=(k+1)%names.length;
      var tmp=receivers[k]; receivers[k]=receivers[swap]; receivers[swap]=tmp;
    }
  }
  var pairs=[];
  for(var m=0;m<names.length;m++){pairs.push({giver: names[m], receiver: receivers[m]});}
  return pairs;
}
function drawSanta(){
  var names=document.getElementById('names').value.split(',').map(function(s){return s.trim();}).filter(function(s){return s.length>0;});
  if(names.length<2){alert('Enter at least two names.');return;}
  var pairs=secretSanta(names);
  var rows=pairs.map(function(p){return p.giver+' buys for '+p.receiver;});
  document.getElementById('out').innerHTML='<h3>SECRET SANTA</h3><p style="font-size:24px">'+rows.join('<br>')+'</p>';
  document.getElementById('out').style.display='block';
}
