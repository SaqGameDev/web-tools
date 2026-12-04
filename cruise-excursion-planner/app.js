
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function CE(){try{return JSON.parse(localStorage.getItem('wt_excursions')||'[]');}catch(e){return [];}}
function m(v,d){return Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function excursionTotal(excursions){return excursions.reduce(function(n,e){return n+e.cost;},0);}
function addExcursion(){var port=document.getElementById('port').value.trim();
  var excursion=document.getElementById('excursion').value.trim();
  var cost=parseFloat(document.getElementById('cost').value);
  if(!port||!excursion||isNaN(cost)){alert('Enter a port, an excursion and a cost.');return;}
  var a=CE(); a.push({port:port, excursion:excursion, cost:cost});
  localStorage.setItem('wt_excursions', JSON.stringify(a));
  document.getElementById('port').value=''; document.getElementById('excursion').value=''; document.getElementById('cost').value=''; renderExcursions();}
function clearExcursions(){if(confirm('Clear all excursions?')){localStorage.removeItem('wt_excursions'); renderExcursions();}}
function renderExcursions(){var a=CE();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CRUISE EXCURSIONS — '+a.length+' planned, total '+m(excursionTotal(a),2)+'</h3>'
    +a.map(function(e){return '<p>'+e.port+' — '+e.excursion+' ('+m(e.cost,2)+')</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderExcursions();
