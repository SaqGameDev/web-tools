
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
  document.getElementById('out').innerHTML='<p style="font-size:26px;font-weight:700;margin:4px 0">Income per year: $'+yearly.toFixed(2)+'</p><p>Invested: <b>$'+invested.toLocaleString()+'</b> · Dividend yield: <b>'+yld.toFixed(2)+'%</b><br>That is $'+(yearly/4).toFixed(2)+' per quarter, $'+(yearly/12).toFixed(2)+' per month.<br>Over '+yrs+' years at '+((gr*100).toFixed(1))+'% growth: <b>$'+total.toFixed(2)+' total dividends</b></p>';
  document.getElementById('out').style.display='block';
}
