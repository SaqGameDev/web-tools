
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,a,b){return v.toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function HC(){try{return JSON.parse(localStorage.getItem('wt_hotels')||'[]');}catch(e){return [];}}
function hotelTotal(pricePerNight, nights, fees){return pricePerNight*nights+fees;}
function addHotel(){var hotel=document.getElementById('hotel').value.trim();
  var price=parseFloat(document.getElementById('price').value);
  var nights=parseInt(document.getElementById('nights').value,10);
  var fees=parseFloat(document.getElementById('fees').value)||0;
  if(!hotel||isNaN(price)||isNaN(nights)){alert('Enter a hotel, a price and nights.');return;}
  var a=HC(); a.push({hotel:hotel, price:price, nights:nights, fees:fees});
  localStorage.setItem('wt_hotels', JSON.stringify(a));
  document.getElementById('hotel').value=''; renderHotels();}
function clearHotels(){if(confirm('Clear all hotels?')){localStorage.removeItem('wt_hotels'); renderHotels();}}
function renderHotels(){var a=HC().sort(function(x,y){return hotelTotal(x.price,x.nights,x.fees)-hotelTotal(y.price,y.nights,y.fees);});
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">HOTELS — cheapest first, '+a.length+' compared</h3>'
    +a.map(function(h){return '<p>'+h.hotel+' — '+m(h.price,2,2)+' x '+h.nights+' nights + '+m(h.fees,2,2)+' fees = <b>'+m(hotelTotal(h.price, h.nights, h.fees),2,2)+'</b></p>';}).join('');
  document.getElementById('out').style.display='block';}
renderHotels();
