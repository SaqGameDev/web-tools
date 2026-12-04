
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
function FP(){try{return JSON.parse(localStorage.getItem('wt_flights')||'[]');}catch(e){return [];}}
function cheapestPrice(prices){if(!prices.length)return null; return prices.reduce(function(m,p){return p.price<m.price?p:m;});}
function addFlightPrice(){var route=document.getElementById('route').value.trim();
  var price=parseFloat(document.getElementById('price').value);
  var date=document.getElementById('date').value;
  if(!route||isNaN(price)||!date){alert('Enter a route, a price and a date.');return;}
  var a=FP(); a.push({route:route, price:price, date:date});
  localStorage.setItem('wt_flights', JSON.stringify(a));
  document.getElementById('route').value=''; document.getElementById('price').value=''; renderFlights();}
function clearFlightPrices(){if(confirm('Clear the flight log?')){localStorage.removeItem('wt_flights'); renderFlights();}}
function renderFlights(){var a=FP();
  var cheap=cheapestPrice(a);
  document.getElementById('out').innerHTML='<h3>FLIGHT PRICES — '+a.length+' logged</h3>'
    +(cheap?'<p style="font-size:24px">Cheapest so far: <b>'+m(cheap.price,2)+'</b> on '+cheap.date+' ('+cheap.route+')</p>':'')
    +a.map(function(f){return '<p>'+f.route+' — '+m(f.price,2)+' on '+f.date+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderFlights();
