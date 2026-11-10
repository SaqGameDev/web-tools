
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcDiv(){
  var sh=+document.getElementById('shares').value||0, pr=+document.getElementById('sprice').value||0;
  var dv=+document.getElementById('div').value||0, gr=(+document.getElementById('growth').value||0)/100;
  var yrs=+document.getElementById('years').value||0;
  if(sh<=0||dv<0){alert('Enter shares and dividend per share.');return;}
  var invested=sh*pr, yearly=sh*dv, yld=invested>0?yearly/invested*100:0;
  var total=0; for(var y=0;y<yrs;y++){total+=sh*dv*Math.pow(1+gr,y);}
  document.getElementById('out').innerHTML='Invested: <b>$'+invested.toLocaleString()+'</b><br>Dividend yield: <b>'+yld.toFixed(2)+'%</b><br>Income per year now: <b>$'+yearly.toFixed(2)+'</b> ($'+(yearly/4).toFixed(2)+'/quarter, $'+(yearly/12).toFixed(2)+'/month)<br>Over '+yrs+' years at '+((gr*100).toFixed(1))+'% growth: <b>$'+total.toFixed(2)+' total dividends</b>';
  document.getElementById('out').style.display='block';
}
