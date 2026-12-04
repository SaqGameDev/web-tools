
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,a,b){return Number(v).toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function giftIdea(who, budget){
  var ideas={
   kid:['A puzzle set','A board game','A colouring kit','A toy car'],
   adult:['A nice notebook','A coffee mug','A plant','A book'],
   friend:['A photo frame','A board game','A snack hamper','A playlist card']
  };
  var list=ideas[who] || ideas['friend'];
  var pick=list[Math.floor(Math.random()*list.length)];
  return pick+' (under '+m(budget,0,0)+')';
}
function showGiftIdea(){
  var who=document.getElementById('who').value;
  var budget=parseFloat(document.getElementById('budget').value);
  if(isNaN(budget)){alert('Enter a budget.');return;}
  document.getElementById('out').innerHTML='<h3>GIFT IDEA</h3><p style="font-size:24px">How about <b>'+giftIdea(who, budget)+'</b>?</p>';
  document.getElementById('out').style.display='block';
}
