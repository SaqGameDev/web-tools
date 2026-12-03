
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var TERMS={
 receipt:{d:'You are paid as soon as the invoice is sent. Best for cash flow.', w:0, days:0},
 net7:{d:'The client has 7 days to pay. Good — you wait about a week.', w:1, days:7},
 net14:{d:'The client has 14 days to pay. Reasonable for most small jobs.', w:1, days:14},
 net30:{d:'The client has 30 days to pay — the most common term. You fund a month of work before you see the money.', w:2, days:30},
 net60:{d:'The client has 60 days to pay. Two months of waiting — only accept this for big, reliable clients.', w:3, days:60},
 net90:{d:'The client has 90 days to pay. Three months. This can break a small business — push back or charge a late fee.', w:4, days:90},
 half:{d:'Half before you start, half on delivery. Good — you are never fully out of pocket.', w:1, days:0},
 cod:{d:'Paid when the work or goods are handed over. Best for one-off sales.', w:0, days:0}};
function explainTerms(){
  var t=TERMS[document.getElementById('term').value];
  var amt=+document.getElementById('amt').value||0;
  var date=new Date(); date.setDate(date.getDate()+t.days);
  var warn=t.w>=3?'<b>Warning: this term is risky for a small business.</b> ':t.w===2?'Acceptable, but watch your cash flow. ':'Good term — low risk. ';
  document.getElementById('out').innerHTML='<p>'+t.d+'</p><p>On a $'+amt.toLocaleString()+' invoice'+(t.days?' you would be paid around <span style="font-size:20px"><b>'+date.toLocaleDateString([], {month:'long', day:'numeric', year:'numeric'})+'</b></span>':' you are paid straight away')+'.</p><p>'+warn+'If you must accept a long term, add a late-fee clause and a discount for early payment.</p>';
  document.getElementById('out').style.display='block';
}
