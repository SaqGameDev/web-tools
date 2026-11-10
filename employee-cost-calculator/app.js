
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
  document.getElementById('out').innerHTML='Salary: $'+sal.toLocaleString()+'<br>Employer tax: $'+(sal*tax).toLocaleString()+'<br>Benefits: $'+ben.toLocaleString()+'<br>Equipment + training: $'+equip.toLocaleString()+'<br><b>True first-year cost: $'+total.toLocaleString()+'</b> ($'+(total/12).toFixed(2)+'/month)<br>That is <b>$'+hourly.toFixed(2)+' per working hour</b> — not $'+(sal/(hrs*52)).toFixed(2)+'.';
  document.getElementById('out').style.display='block';
}
