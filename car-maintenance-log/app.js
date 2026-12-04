
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function CM(){try{return JSON.parse(localStorage.getItem('wt_car')||'[]');}catch(e){return [];}}
function nextServiceMileage(mileage, interval){return mileage+interval;}
function addCarService(){var service=document.getElementById('service').value.trim();
  var date=document.getElementById('date').value;
  var mileage=parseInt(document.getElementById('mileage').value,10);
  if(!service||!date||isNaN(mileage)){alert('Enter a service, a date and a mileage.');return;}
  var a=CM(); a.push({service:service, date:date, mileage:mileage});
  localStorage.setItem('wt_car', JSON.stringify(a));
  document.getElementById('service').value=''; document.getElementById('mileage').value=''; renderCar();}
function clearCarServices(){if(confirm('Clear the car log?')){localStorage.removeItem('wt_car'); renderCar();}}
function renderCar(){var a=CM();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CAR MAINTENANCE — '+a.length+' service(s)</h3>'
    +a.map(function(s){return '<p>'+s.service+' — '+s.date+', '+m(s.mileage,0)+' miles (next service by '+m(nextServiceMileage(s.mileage, 10000),0)+' miles)</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderCar();
