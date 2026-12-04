
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function outfitFor(temp){
  if(temp<0){return 'Heavy coat, gloves, hat and scarf.';}
  if(temp<10){return 'Warm coat, jumper and closed shoes.';}
  if(temp<18){return 'Light jacket and long sleeves.';}
  if(temp<25){return 'T-shirt and light trousers.';}
  return 'T-shirt, shorts and a hat — and sunscreen.';
}
function showOutfit(){
  var temp=parseFloat(document.getElementById('temp').value);
  if(isNaN(temp)){alert('Enter a temperature.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">OUTFIT FOR '+temp+'C</h3><p>'+outfitFor(temp)+'</p>';
  document.getElementById('out').style.display='block';
}
