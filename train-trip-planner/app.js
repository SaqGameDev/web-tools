
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function TT(){try{return JSON.parse(localStorage.getItem('wt_train')||'[]');}catch(e){return [];}}
function addLeg(){var from=document.getElementById('from').value.trim();
  var to=document.getElementById('to').value.trim();
  var departure=document.getElementById('departure').value;
  if(!from||!to||!departure){alert('Enter from, to and a departure time.');return;}
  var a=TT(); a.push({from:from, to:to, departure:departure, platform:document.getElementById('platform').value.trim()});
  localStorage.setItem('wt_train', JSON.stringify(a));
  document.getElementById('from').value=''; document.getElementById('to').value=''; renderLegs();}
function clearLegs(){if(confirm('Clear the trip?')){localStorage.removeItem('wt_train'); renderLegs();}}
function renderLegs(){var a=TT().sort(function(x,y){return x.departure<y.departure?-1:1;});
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">TRAIN TRIP — '+a.length+' leg(s)</h3>'
    +a.map(function(l){return '<p>'+l.departure+' — '+l.from+' to '+l.to+(l.platform?' (platform '+l.platform+')':'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderLegs();
