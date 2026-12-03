
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function BL(){try{return JSON.parse(localStorage.getItem('wt_bills')||'[]');}catch(e){return [];}}
function addBill(){var n=document.getElementById('bname').value.trim(), a=+document.getElementById('bamt').value||0;
  var d=+document.getElementById('bday').value||0;
  if(!n||!a||d<1||d>31){alert('Enter a name, amount and due day (1-31).');return;}
  var b=BL(); b.push({n:n,a:a,d:d}); localStorage.setItem('wt_bills', JSON.stringify(b));
  document.getElementById('bname').value=''; document.getElementById('bamt').value=''; renderBills();}
function clearBills(){if(confirm('Delete all bills?')){localStorage.removeItem('wt_bills'); renderBills();}}
function renderBills(){var b=BL().sort(function(x,y){return x.d-y.d;});
  var today=new Date().getDate();
  var total=b.reduce(function(s,x){return s+x.a;},0);
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">Total bills: <b>$'+total.toFixed(2)+'/month</b></p>'
    +b.map(function(x){var due=x.d>=today?x.d-today:x.d+30-today;
      return '<p>Day '+x.d+' — '+x.n+' — $'+x.a.toFixed(2)+(due<=3?' — <b>due in '+due+' day'+(due===1?'':'s')+'!</b>':' — due in '+due+' days')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderBills();
