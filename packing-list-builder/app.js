
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function PL(){try{return JSON.parse(localStorage.getItem('wt_pack')||'[]');}catch(e){return [];}}
function checkProgress(done, total){return total?Math.round(done/total*100):0;}
function addPackItem(){var item=document.getElementById('item').value.trim();
  if(!item){alert('Enter an item.');return;}
  var a=PL(); a.push({item:item, cat:document.getElementById('cat').value, packed:false});
  localStorage.setItem('wt_pack', JSON.stringify(a));
  document.getElementById('item').value=''; renderPack();}
function clearPackItems(){if(confirm('Clear the packing list?')){localStorage.removeItem('wt_pack'); renderPack();}}
function renderPack(){var a=PL();
  var done=a.filter(function(i){return i.packed;}).length;
  document.getElementById('out').innerHTML='<h3 style="font-size:26px">PACKING LIST — '+a.length+' item(s), '+checkProgress(done, a.length)+'% packed</h3>'
    +a.map(function(i){return '<p>['+i.cat+'] '+i.item+(i.packed?' — packed':'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderPack();
