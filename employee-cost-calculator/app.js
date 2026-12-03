
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcEmp(){
  var sal=+document.getElementById('sal').value||0, tax=(+document.getElementById('tax').value||0)/100;
  var ben=+document.getElementById('ben').value||0, equip=+document.getElementById('equip').value||0;
  var hrs=+document.getElementById('hrs').value||0;
  if(sal<=0){alert('Enter a salary.');return;}
  var total=sal+sal*tax+ben+equip, hourly=hrs>0?total/(hrs*52):0;
  var m=function(v){return v.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});};
  document.getElementById('out').innerHTML='Salary: $'+m(sal)+'<br>Employer tax: $'+m(sal*tax)+'<br>Benefits: $'+m(ben)+'<br>Equipment + training: $'+m(equip)+'<br><p style="font-size:24px;font-weight:700;margin:12px 0 4px">True first-year cost: $'+m(total)+'</p><p style="margin:0 0 8px">($'+m(total/12)+'/month)</p>That is <b>$'+m(hourly)+' per working hour</b> — not $'+m(sal/(hrs*52))+'.';
  document.getElementById('out').style.display='block';
}
