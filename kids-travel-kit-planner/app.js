
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function TK(){try{return JSON.parse(localStorage.getItem('wt_travelkit')||'[]');}catch(e){return [];}}
function addKitItem(){var item=document.getElementById('item').value.trim();
  if(!item){alert('Enter an item.');return;}
  var a=TK(); a.push(item);
  localStorage.setItem('wt_travelkit', JSON.stringify(a));
  document.getElementById('item').value=''; renderKit();}
function clearKit(){if(confirm('Clear the kit?')){localStorage.removeItem('wt_travelkit'); renderKit();}}
function renderKit(){var a=TK();
  var hours=parseFloat(document.getElementById('hours').value)||0;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">TRAVEL KIT — '+hours+' hour journey, '+a.length+' item(s)</h3>'
    +a.map(function(i){return '<p>'+i+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderKit();
