
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var SAUCES={bechamel:'butter : flour : milk = 1 : 1 : 10', 'tomato sauce':'oil : tomatoes = 1 : 10', mayonnaise:'egg yolk : oil = 1 yolk : 200 ml', vinaigrette:'oil : vinegar = 3 : 1'};
function sauceRatio(sauce){return SAUCES[sauce];}
function calcSauce(){
  var sauce=document.getElementById('sauce').value;
  var base=parseFloat(document.getElementById('base').value);
  if(isNaN(base)||base<=0){alert('Enter the base amount.');return;}
  document.getElementById('out').innerHTML='<h3>SAUCE — '+sauce+'</h3><p style="font-size:24px">Ratio: <b>'+sauceRatio(sauce)+'</b>.</p><p>For '+base+' g of base, scale the rest by the same ratio.</p>';
  document.getElementById('out').style.display='block';
}
