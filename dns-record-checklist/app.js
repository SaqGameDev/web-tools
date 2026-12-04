
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function dnsChecks(domain){
  return [
   'A record for '+domain+' points at the right server IP',
   'CNAME for www.'+domain+' points at '+domain,
   'MX records for '+domain+' point at your mail provider',
   'SPF TXT record for '+domain+' lists your mail senders',
   'DKIM TXT record for '+domain+' is published',
   'DMARC TXT record for '+domain+' is set to quarantine or reject',
   'TTL values are low before the move, then raised after',
  ];
}
function showDnsChecks(){
  var domain=document.getElementById('domain').value.trim();
  if(!domain){alert('Fill in the domain.');return;}
  var checks=dnsChecks(domain);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">DNS CHECKLIST — '+domain+'</h3><ol><li>'+checks.join('</li><li>')+'</li></ol>';
  document.getElementById('out').style.display='block';
}
