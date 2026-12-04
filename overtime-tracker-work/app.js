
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
function totalHours(list){return Math.round(list.reduce(function(a,b){return a+b;},0)*100)/100;}
function loadOvertime(){try{return JSON.parse(localStorage.getItem('wt_overtime')||'[]');}catch(e){return [];}}
function addOvertime(){
  var date=document.getElementById('date').value;
  var hours=parseFloat(document.getElementById('hours').value);
  if(!date||isNaN(hours)){alert('Fill in date and hours.');return;}
  var list=loadOvertime(); list.push(hours);
  localStorage.setItem('wt_overtime', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>OVERTIME</h3><p style="font-size:24px">'+list.length+' entry(ies) — total '+m(totalHours(list),0,2)+' hours.</p>';
  document.getElementById('out').style.display='block';
}
