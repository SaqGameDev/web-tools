
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function TD(){try{return JSON.parse(localStorage.getItem('wt_traveldocs')||'[]');}catch(e){return [];}}
function findDoc(docs, query){var q=query.toLowerCase(); return docs.filter(function(d){return d.doc.toLowerCase().indexOf(q)>=0;});}
function addDoc(){var doc=document.getElementById('doc').value.trim();
  var where=document.getElementById('where').value.trim();
  if(!doc||!where){alert('Enter a document and where it is.');return;}
  var a=TD(); a.push({doc:doc, where:where});
  localStorage.setItem('wt_traveldocs', JSON.stringify(a));
  document.getElementById('doc').value=''; document.getElementById('where').value=''; renderDocs();}
function searchDocs(){var q=document.getElementById('search').value.trim();
  if(!q){alert('Enter what to search for.');return;}
  var found=findDoc(TD(), q);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">DOCUMENTS — "'+q+'"</h3>'
    +(found.length?found.map(function(d){return '<p><b>'+d.doc+':</b> '+d.where+'</p>';}).join(''):'<p>No document logged for that.</p>');
  document.getElementById('out').style.display='block';}
function clearDocs(){if(confirm('Clear all documents?')){localStorage.removeItem('wt_traveldocs'); renderDocs();}}
function renderDocs(){var a=TD();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">TRAVEL DOCUMENTS — '+a.length+' logged</h3>'
    +a.map(function(d){return '<p><b>'+d.doc+':</b> '+d.where+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderDocs();
