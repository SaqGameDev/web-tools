
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function FE(){try{return JSON.parse(localStorage.getItem('wt_flightent')||'[]');}catch(e){return [];}}
function totalMinutes(items){return items.reduce(function(n,i){return n+i.minutes;},0);}
function addEntertainment(){var title=document.getElementById('title').value.trim();
  var minutes=parseInt(document.getElementById('minutes').value,10);
  if(!title||isNaN(minutes)){alert('Enter a title and a length.');return;}
  var a=FE(); a.push({type:document.getElementById('type').value, title:title, minutes:minutes});
  localStorage.setItem('wt_flightent', JSON.stringify(a));
  document.getElementById('title').value=''; renderEntertainment();}
function clearEntertainment(){if(confirm('Clear the plan?')){localStorage.removeItem('wt_flightent'); renderEntertainment();}}
function renderEntertainment(){var a=FE();
  var flight=parseFloat(document.getElementById('flight').value)||0;
  var mins=totalMinutes(a);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FLIGHT ENTERTAINMENT — '+a.length+' item(s), '+mins+' minutes planned for a '+flight+'-hour flight</h3>'
    +a.map(function(i){return '<p>['+i.type+'] '+i.title+' — '+i.minutes+' min</p>';}).join('')
    +'<p>'+(mins>=flight*60?'Enough to fill the flight.':'Add more — you have '+(Math.round(flight*60-mins))+' minutes unfilled.')+'</p>';
  document.getElementById('out').style.display='block';}
renderEntertainment();
