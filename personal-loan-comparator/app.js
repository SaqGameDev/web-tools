
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function addOffer(){var n=document.querySelectorAll('#offers .off').length; if(n>=3){alert('Three offers is enough to compare.');return;}
  var d=document.createElement('div'); d.className='off card';
  d.innerHTML='<label>Offer '+(n+1)+' — lender, rate %, years, fees $</label><div class="row"><div><input class="ln" aria-label="Lender name" placeholder="Bank A"></div><div><input class="rt" type="number" aria-label="Interest rate percent per year" placeholder="Rate %" value="9" step="0.1"></div></div><div class="row"><div><input class="yr" type="number" aria-label="Term in years" placeholder="Years" value="3"></div><div><input class="fe" type="number" aria-label="Fees in dollars" placeholder="Fees $" value="0"></div></div>';
  document.getElementById('offers').appendChild(d);}
addOffer(); addOffer();
function compareLoans(){
  var amt=+document.getElementById('amt').value||0; if(amt<=0){alert('Enter a loan amount.');return;}
  var rows=[...document.querySelectorAll('#offers .off')].map(function(o){
    var r=(+o.querySelector('.rt').value||0)/100/12, n=(+o.querySelector('.yr').value||0)*12, fe=+o.querySelector('.fe').value||0;
    var m=amt*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
    return {name:o.querySelector('.ln').value||'Offer', monthly:m, total:m*n+fe};});
  rows.sort(function(a,b){return a.total-b.total;});
  document.getElementById('out').innerHTML='<table><tr><th>Offer</th><th>Monthly</th><th>Total cost</th></tr>'
    +rows.map(function(r,i){return '<tr><td>'+r.name+(i===0?' <b>— cheapest</b>':'')+'</td><td>$'+r.monthly.toFixed(2)+'</td><td>$'+r.total.toFixed(2)+'</td></tr>';}).join('')+'</table>'
    +'<p style="font-size:20px;font-weight:700">Cheapest ('+rows[0].name+') saves $'+(rows[rows.length-1].total-rows[0].total).toFixed(2)+' vs the priciest.</p>';
  document.getElementById('out').style.display='block';
}
