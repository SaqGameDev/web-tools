
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function averageSalary(list){return Math.round(list.reduce(function(a,b){return a+b;},0)/list.length*100)/100;}
function m(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function loadSalaries(){try{return JSON.parse(localStorage.getItem('wt_salaries')||'[]');}catch(e){return [];}}
function addSalaryHistory(){
  var job=document.getElementById('job').value.trim();
  var salary=parseFloat(document.getElementById('salary').value);
  if(!job||isNaN(salary)){alert('Fill in job and salary.');return;}
  var list=loadSalaries(); list.push(salary);
  localStorage.setItem('wt_salaries', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>SALARY HISTORY</h3><p style="font-size:24px">'+list.length+' job(s) — average salary '+m(averageSalary(list),2)+'.</p><p>Latest: '+job+' ('+m(salary,2)+').</p>';
  document.getElementById('out').style.display='block';
}
