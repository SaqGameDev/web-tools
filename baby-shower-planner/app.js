
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function SG(){try{return JSON.parse(localStorage.getItem('wt_showergames')||'[]');}catch(e){return [];}}
function addShowerGame(){var game=document.getElementById('game').value.trim();
  if(!game){alert('Enter a game.');return;}
  var a=SG(); a.push(game);
  localStorage.setItem('wt_showergames', JSON.stringify(a));
  document.getElementById('game').value=''; renderShower();}
function clearShowerGames(){if(confirm('Clear the games?')){localStorage.removeItem('wt_showergames'); renderShower();}}
function renderShower(){var a=SG();
  var guests=parseInt(document.getElementById('guests').value,10)||0;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BABY SHOWER — '+guests+' guest(s), '+a.length+' game(s)</h3>'
    +a.map(function(g){return '<p>'+g+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderShower();
