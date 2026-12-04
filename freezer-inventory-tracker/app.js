
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function FZ(){try{return JSON.parse(localStorage.getItem('wt_freezer')||'[]');}catch(e){return [];}}
function addFreezer(){var item=document.getElementById('item').value.trim();
  var frozen=document.getElementById('frozen').value;
  if(!item||!frozen){alert('Enter an item and the date frozen.');return;}
  var a=FZ(); a.push({item:item, frozen:frozen});
  localStorage.setItem('wt_freezer', JSON.stringify(a));
  document.getElementById('item').value=''; renderFreezer();}
function clearFreezer(){if(confirm('Clear the whole freezer?')){localStorage.removeItem('wt_freezer'); renderFreezer();}}
function renderFreezer(){var a=FZ().sort(function(x,y){return x.frozen<y.frozen?-1:1;});
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FREEZER — '+a.length+' item(s), oldest first</h3>'
    +a.map(function(i){return '<p>'+i.item+' — frozen '+i.frozen+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderFreezer();
