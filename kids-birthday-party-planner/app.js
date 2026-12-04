
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function PG(){try{return JSON.parse(localStorage.getItem('wt_partygames')||'[]');}catch(e){return [];}}
function addPartyGame(){var game=document.getElementById('game').value.trim();
  if(!game){alert('Enter a game.');return;}
  var a=PG(); a.push(game);
  localStorage.setItem('wt_partygames', JSON.stringify(a));
  document.getElementById('game').value=''; renderParty();}
function clearPartyGames(){if(confirm('Clear the games?')){localStorage.removeItem('wt_partygames'); renderParty();}}
function renderParty(){var a=PG();
  var guests=parseInt(document.getElementById('guests').value,10)||0;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">BIRTHDAY PARTY — '+guests+' guest(s), '+a.length+' game(s)</h3>'
    +a.map(function(g){return '<p>'+g+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderParty();
