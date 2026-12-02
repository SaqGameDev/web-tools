
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcLB(){
  var price=+document.getElementById('price').value||0, down=+document.getElementById('down').value||0;
  var r=(+document.getElementById('lrate').value||0)/100/12, n=(+document.getElementById('lyears').value||0)*12;
  var lease=+document.getElementById('lease').value||0, ly=(+document.getElementById('leaseYears').value||0);
  var resid=+document.getElementById('resid').value||0;
  if(price<=0||n<=0||ly<=0){alert('Enter car price, loan term and lease term.');return;}
  var P=price-down, m=P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
  var buyCost=down+m*n-resid;
  var years=n/12, leaseCost=lease*12*years;
  document.getElementById('out').innerHTML='Buying over '+years+' years: down $'+down.toLocaleString()+' + payments $'+(m*n).toFixed(0)+' − car still worth $'+resid.toLocaleString()+' = <b>$'+buyCost.toFixed(0)+'</b><br>Leasing over the same '+years+' years: <b>$'+leaseCost.toFixed(0)+'</b> (and you own nothing at the end)<p style="font-size:20px;margin:12px 0 0"><b>'+(buyCost<leaseCost?'Buying wins by $'+(leaseCost-buyCost).toFixed(0)+'.':'Leasing wins by $'+(buyCost-leaseCost).toFixed(0)+'.')+'</b></p>';
  document.getElementById('out').style.display='block';
}
