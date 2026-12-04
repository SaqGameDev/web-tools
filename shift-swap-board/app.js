
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadSwaps(){try{return JSON.parse(localStorage.getItem('wt_swaps')||'[]');}catch(e){return [];}}
function countSwaps(){return loadSwaps().length;}
function addSwap(){
  var name=document.getElementById('name').value.trim();
  var date=document.getElementById('date').value;
  var shift=document.getElementById('shift').value.trim();
  if(!name||!date||!shift){alert('Fill in name, date and shift.');return;}
  var list=loadSwaps(); list.push({name:name, date:date, shift:shift});
  localStorage.setItem('wt_swaps', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SHIFT SWAP BOARD</h3><p>'+list.length+' request(s) posted.</p><p>Latest: '+name+' — '+date+' ('+shift+').</p>';
  document.getElementById('out').style.display='block';
}
