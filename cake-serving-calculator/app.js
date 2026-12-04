
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var CAKE={'6 inch round':8, '8 inch round':12, '10 inch round':20, '9x13 inch tray':24};
function cakeServings(tin){return CAKE[tin];}
function showCakeServings(){
  var tin=document.getElementById('tin').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CAKE — '+tin+'</h3><p>About <b>'+cakeServings(tin)+' servings</b>.</p>';
  document.getElementById('out').style.display='block';
}
