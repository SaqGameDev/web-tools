
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function RR(){try{return JSON.parse(localStorage.getItem('wt_rent_roll')||'[]');}catch(e){return [];}}
function addRent(){var u=document.getElementById('unit').value.trim(), t=document.getElementById('tenant').value.trim();
  var d=+document.getElementById('due').value||0, p=+document.getElementById('paid').value||0;
  if(!u||!d){alert('Enter a unit and rent due.');return;}
  var r=RR(), i=r.findIndex(function(x){return x.u===u;});
  var row={u:u,t:t,d:d,p:p};
  if(i>=0)r[i]=row; else r.push(row);
  localStorage.setItem('wt_rent_roll', JSON.stringify(r));
  document.getElementById('unit').value=''; document.getElementById('tenant').value=''; document.getElementById('due').value=''; document.getElementById('paid').value=''; renderRR();}
function clearRent(){if(confirm('Clear the whole rent roll?')){localStorage.removeItem('wt_rent_roll'); renderRR();}}
function renderRR(){var r=RR(), due=0, paid=0, late=[];
  r.forEach(function(x){due+=x.d; paid+=x.p; if(x.p<x.d)late.push(x.u+' ('+x.t+') owes $'+(x.d-x.p).toFixed(2));});
  document.getElementById('out').innerHTML='<h3>Rent due: $'+due.toFixed(2)+' — collected: $'+paid.toFixed(2)+' — outstanding: $'+(due-paid).toFixed(2)+'</h3>'
    +r.map(function(x){return '<p>'+x.u+' — '+x.t+': $'+x.p.toFixed(2)+' of $'+x.d.toFixed(2)+(x.p>=x.d?' — paid':' — <b>LATE</b>')+'</p>';}).join('')
    +(late.length?'<p><b>Late:</b> '+late.join(', ')+'</p>':'<p class="muted">All units paid in full.</p>');
  document.getElementById('out').style.display='block';}
renderRR();
