
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function EM(){try{return JSON.parse(localStorage.getItem('wt_earnest')||'[]');}catch(e){return [];}}
function addEarnest(){var p=document.getElementById('prop').value.trim(), a=+document.getElementById('amt').value||0;
  var d=document.getElementById('due').value;
  if(!p||!a||!d){alert('Enter property, amount and due date.');return;}
  var e=EM(); e.push({p:p,a:a,d:d,s:document.getElementById('status').value}); localStorage.setItem('wt_earnest', JSON.stringify(e));
  document.getElementById('prop').value=''; document.getElementById('amt').value=''; renderEM();}
function clearEarnest(){if(confirm('Clear the whole tracker?')){localStorage.removeItem('wt_earnest'); renderEM();}}
function renderEM(){var e=EM(), total=0, held=0, now=new Date();
  var m=function(v,a,b){return v.toLocaleString(undefined,{minimumFractionDigits:a,maximumFractionDigits:b});};
  e.forEach(function(x){total+=x.a; if(x.s==='Paid')held+=x.a;});
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">Total earnest money: $'+m(total,2,2)+' — held (paid): $'+m(held,2,2)+'</p>'
    +e.map(function(x){var days=Math.ceil((new Date(x.d)-now)/86400000);
      return '<p>'+x.p+': $'+m(x.a,2,2)+' — '+x.s+' — due '+x.d+(x.s==='Due'?(days>=0?' ('+days+' days left)':' (OVERDUE by '+Math.abs(days)+' days)'):'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderEM();
