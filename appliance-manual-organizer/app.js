
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function AM(){try{return JSON.parse(localStorage.getItem('wt_manuals')||'[]');}catch(e){return [];}}
function heroH(t){return '<h3 style="font-size:24px">'+t+'</h3>';}
function findManual(manuals, query){var q=query.toLowerCase(); return manuals.filter(function(m){return m.appliance.toLowerCase().indexOf(q)>=0||m.model.toLowerCase().indexOf(q)>=0;});}
function addManual(){var appliance=document.getElementById('appliance').value.trim();
  var model=document.getElementById('model').value.trim();
  if(!appliance||!model){alert('Enter an appliance and a model number.');return;}
  var a=AM(); a.push({appliance:appliance, model:model, where:document.getElementById('where').value.trim()});
  localStorage.setItem('wt_manuals', JSON.stringify(a));
  document.getElementById('appliance').value=''; document.getElementById('model').value=''; document.getElementById('where').value=''; renderManuals();}
function searchManuals(){var q=document.getElementById('search').value.trim();
  if(!q){alert('Enter what to search for.');return;}
  var found=findManual(AM(), q);
  document.getElementById('out').innerHTML=heroH('MANUALS — "'+q+'"')
    +(found.length?found.map(function(m){return '<p><b>'+m.appliance+' ('+m.model+'):</b> '+(m.where||'location not noted')+'</p>';}).join(''):'<p>No manual logged for that.</p>');
  document.getElementById('out').style.display='block';}
function clearManuals(){if(confirm('Clear all manuals?')){localStorage.removeItem('wt_manuals'); renderManuals();}}
function renderManuals(){var a=AM();
  document.getElementById('out').innerHTML=heroH('APPLIANCE MANUALS — '+a.length+' logged')
    +a.map(function(m){return '<p><b>'+m.appliance+' ('+m.model+'):</b> '+(m.where||'location not noted')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderManuals();
