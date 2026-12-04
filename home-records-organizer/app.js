
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadHome(){try{return JSON.parse(localStorage.getItem('wt_home')||'[]');}catch(e){return [];}}
function homeTotal(items){
  var total=0;
  items.forEach(function(i){total+=i.cost;});
  return total;
}
function m(v,a,b){return Number(v).toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function addHomeRecord(){
  var date=document.getElementById('date').value;
  var job=document.getElementById('job').value.trim();
  var cost=parseFloat(document.getElementById('cost').value);
  if(!date||!job||isNaN(cost)){alert('Fill in date, job and cost.');return;}
  var list=loadHome(); list.push({date:date, job:job, cost:cost});
  localStorage.setItem('wt_home', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>HOME RECORDS</h3><p style="font-size:24px">'+list.length+' record(s) — total spent <b>'+m(homeTotal(list),2,2)+'</b>.</p><p>Latest: '+job+' on '+date+'.</p>';
  document.getElementById('out').style.display='block';
}
