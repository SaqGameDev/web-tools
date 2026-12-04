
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
function CR(){try{return JSON.parse(localStorage.getItem('wt_carrental')||'[]');}catch(e){return [];}}
function rentalTotal(daily, days, insurance){return daily*days+insurance;}
function addRental(){var company=document.getElementById('company').value.trim();
  var daily=parseFloat(document.getElementById('daily').value);
  var days=parseInt(document.getElementById('days').value,10);
  var insurance=parseFloat(document.getElementById('insurance').value)||0;
  if(!company||isNaN(daily)||isNaN(days)){alert('Enter a company, a daily rate and days.');return;}
  var a=CR(); a.push({company:company, daily:daily, days:days, insurance:insurance});
  localStorage.setItem('wt_carrental', JSON.stringify(a));
  document.getElementById('company').value=''; renderRentals();}
function clearRentals(){if(confirm('Clear all rentals?')){localStorage.removeItem('wt_carrental'); renderRentals();}}
function renderRentals(){var a=CR().sort(function(x,y){return rentalTotal(x.daily,x.days,x.insurance)-rentalTotal(y.daily,y.days,y.insurance);});
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CAR RENTALS — cheapest first, '+a.length+' compared</h3>'
    +a.map(function(r){return '<p>'+r.company+' — '+m(r.daily,2)+' x '+r.days+' days + '+m(r.insurance,2)+' insurance = <b>'+m(rentalTotal(r.daily, r.days, r.insurance),2)+'</b></p>';}).join('');
  document.getElementById('out').style.display='block';}
renderRentals();
