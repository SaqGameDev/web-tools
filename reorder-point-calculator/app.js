
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function calcReorder(){
  var daily=+document.getElementById('daily').value||0, lead=+document.getElementById('lead').value||0;
  var safety=+document.getElementById('safety').value||0, stock=+document.getElementById('stock').value||0;
  if(daily<=0){alert('Enter average daily sales.');return;}
  var rop=daily*lead+safety, daysLeft=Math.floor((stock-safety)/daily);
  document.getElementById('out').innerHTML='<p style="font-size:24px;margin:0 0 8px">Reorder point: <b>'+rop.toLocaleString(undefined,{maximumFractionDigits:0})+' units</b></p>('+daily+' a day × '+lead+' days lead time + '+safety+' safety stock)<br>'
    +'You have '+stock+' units — at current sales you hit the reorder point in about <b>'+Math.max(0,daysLeft)+' days</b>.<br>'
    +(stock<=rop?'<b>Order now — you are at or below the reorder point.</b>':'<span class="muted">No need to order yet.</span>');
  document.getElementById('out').style.display='block';
}
