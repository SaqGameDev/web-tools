
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function WC(){try{return JSON.parse(localStorage.getItem('wt_worldclock')||'[]');}catch(e){return [];}}
function localTime(utcTime, offset){var parts=utcTime.split(':'); var h=(parseInt(parts[0],10)+offset+24)%24; return String(h).padStart(2,'0')+':'+parts[1];}
function addCity(){var city=document.getElementById('city').value.trim();
  var offset=parseInt(document.getElementById('offset').value,10);
  if(!city||isNaN(offset)){alert('Enter a city and a UTC offset.');return;}
  var a=WC(); a.push({city:city, offset:offset});
  localStorage.setItem('wt_worldclock', JSON.stringify(a));
  document.getElementById('city').value=''; renderCities();}
function clearCities(){if(confirm('Clear all cities?')){localStorage.removeItem('wt_worldclock'); renderCities();}}
function renderCities(){var a=WC();
  var utc=document.getElementById('utc').value||'12:00';
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">WORLD CLOCK — UTC '+utc+'</h3>'
    +a.map(function(c){return '<p>'+c.city+' (UTC'+(c.offset>=0?'+':'')+c.offset+'): <b>'+localTime(utc, c.offset)+'</b></p>';}).join('');
  document.getElementById('out').style.display='block';}
renderCities();
