
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadVehicle(){try{return JSON.parse(localStorage.getItem('wt_vehicle')||'[]');}catch(e){return [];}}
function vehicleTotal(items){
  var total=0;
  items.forEach(function(i){total+=i.cost;});
  return total;
}
function m(v,a,b){return Number(v).toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function addVehicleRecord(){
  var date=document.getElementById('date').value;
  var service=document.getElementById('service').value.trim();
  var cost=parseFloat(document.getElementById('cost').value);
  if(!date||!service||isNaN(cost)){alert('Fill in date, service and cost.');return;}
  var list=loadVehicle(); list.push({date:date, service:service, cost:cost});
  localStorage.setItem('wt_vehicle', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>VEHICLE RECORDS</h3><p style="font-size:24px">'+list.length+' record(s) — total spent <b>'+m(vehicleTotal(list),2,2)+'</b>.</p><p>Latest: '+service+' on '+date+'.</p>';
  document.getElementById('out').style.display='block';
}
