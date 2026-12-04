
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function FT(){try{return JSON.parse(localStorage.getItem('wt_ferry')||'[]');}catch(e){return [];}}
function addSailing(){var route=document.getElementById('route').value.trim();
  var departure=document.getElementById('departure').value;
  if(!route||!departure){alert('Enter a route and a departure time.');return;}
  var a=FT(); a.push({route:route, departure:departure, ticket:document.getElementById('ticket').value});
  localStorage.setItem('wt_ferry', JSON.stringify(a));
  document.getElementById('route').value=''; renderFerry();}
function clearSailings(){if(confirm('Clear the trip?')){localStorage.removeItem('wt_ferry'); renderFerry();}}
function renderFerry(){var a=FT().sort(function(x,y){return x.departure<y.departure?-1:1;});
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FERRY TRIP — '+a.length+' sailing(s)</h3>'
    +a.map(function(s){return '<p>'+s.departure+' — '+s.route+' (ticket booked: '+s.ticket+')</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderFerry();
