
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function MT(){try{return JSON.parse(localStorage.getItem('wt_travelmeds')||'[]');}catch(e){return [];}}
function addMed(){var medicine=document.getElementById('medicine').value.trim();
  var dose=document.getElementById('dose').value.trim();
  var qty=parseInt(document.getElementById('qty').value,10);
  if(!medicine||isNaN(qty)){alert('Enter a medicine and a quantity.');return;}
  var a=MT(); a.push({medicine:medicine, dose:dose, qty:qty});
  localStorage.setItem('wt_travelmeds', JSON.stringify(a));
  document.getElementById('medicine').value=''; document.getElementById('dose').value=''; renderMeds();}
function clearMeds(){if(confirm('Clear the medication list?')){localStorage.removeItem('wt_travelmeds'); renderMeds();}}
function renderMeds(){var a=MT();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">MEDICATION LIST — '+a.length+' medicine(s)</h3>'
    +a.map(function(m){return '<p>'+m.medicine+(m.dose?' ('+m.dose+')':'')+' — x'+m.qty+'</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderMeds();
