
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function makeTestimonialRequest(){
  var business=document.getElementById('business').value.trim();
  var customer=document.getElementById('customer').value.trim();
  var product=document.getElementById('product').value.trim();
  if(!business||!customer||!product){alert('Fill in business, customer and product.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">TESTIMONIAL REQUEST LETTER (DRAFT)</h3><p>Dear '+customer+',</p><p>Thank you for buying '+product+' from '+business+'. Would you share a few words about it? Your testimonial helps other players find us.</p>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
