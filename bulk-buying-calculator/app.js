
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function m(v,d){return v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
function unitPrice(price, qty){return Math.round(price/qty*100)/100;}
function compareBulk(){
  var bulkPrice=parseFloat(document.getElementById('bulkPrice').value);
  var bulkQty=parseFloat(document.getElementById('bulkQty').value);
  var smallPrice=parseFloat(document.getElementById('smallPrice').value);
  var smallQty=parseFloat(document.getElementById('smallQty').value);
  if(isNaN(bulkPrice)||isNaN(bulkQty)||bulkQty<=0||isNaN(smallPrice)||isNaN(smallQty)||smallQty<=0){alert('Enter both prices and quantities.');return;}
  var bulk=unitPrice(bulkPrice, bulkQty);
  var small=unitPrice(smallPrice, smallQty);
  document.getElementById('out').innerHTML='<h3>BULK BUYING</h3><p>Bulk: '+m(bulk,2)+' per unit. Small: '+m(small,2)+' per unit.</p><p style="font-size:24px">'+(bulk<small?'<b>Bulk is cheaper</b> by '+m(Math.round((small-bulk)*100)/100,2)+' per unit.':bulk>small?'<b>Small is cheaper</b> — the bulk deal is not a deal.':'Same price per unit.')+'</p>';
  document.getElementById('out').style.display='block';
}
