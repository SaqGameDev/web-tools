
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function GR(){try{return JSON.parse(localStorage.getItem('wt_growth')||'[]');}catch(e){return [];}}
function addGrowth(){var weight=parseFloat(document.getElementById('weight').value);
  var height=parseFloat(document.getElementById('height').value);
  if(isNaN(weight)||isNaN(height)){alert('Enter weight and height.');return;}
  var a=GR(); a.push({weight:weight, height:height, date:new Date().toISOString().slice(0,10)});
  localStorage.setItem('wt_growth', JSON.stringify(a)); renderGrowth();}
function clearGrowth(){if(confirm('Clear the log?')){localStorage.removeItem('wt_growth'); renderGrowth();}}
function renderGrowth(){var a=GR();
  var last=a.length?a[a.length-1]:null;
  document.getElementById('out').innerHTML='<h3>BABY GROWTH — '+a.length+' measurement(s)</h3>'
    +(last?'<p style="font-size:24px">Latest: '+last.weight+' kg, '+last.height+' cm ('+last.date+').</p>':'')
    +a.map(function(g){return '<p>'+g.date+' — '+g.weight+' kg, '+g.height+' cm</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderGrowth();
