
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var ELEMENTS={H:['Hydrogen',1,1.008], He:['Helium',2,4.003], Li:['Lithium',3,6.94], Be:['Beryllium',4,9.012], B:['Boron',5,10.81], C:['Carbon',6,12.011], N:['Nitrogen',7,14.007], O:['Oxygen',8,15.999], F:['Fluorine',9,18.998], Ne:['Neon',10,20.18], Na:['Sodium',11,22.99], Mg:['Magnesium',12,24.305], Al:['Aluminium',13,26.982], Si:['Silicon',14,28.085], P:['Phosphorus',15,30.974], S:['Sulfur',16,32.06], Cl:['Chlorine',17,35.45], Ar:['Argon',18,39.948], K:['Potassium',19,39.098], Ca:['Calcium',20,40.078], Fe:['Iron',26,55.845], Cu:['Copper',29,63.546], Zn:['Zinc',30,65.38], Ag:['Silver',47,107.868], Au:['Gold',79,196.967], Pb:['Lead',82,207.2]};
function findElementBySymbol(sym){var k=Object.keys(ELEMENTS).find(function(x){return x.toLowerCase()===sym.toLowerCase();}); return k?ELEMENTS[k]:null;}
function findElement(){
  var sym=document.getElementById('symbol').value.trim();
  if(!sym){alert('Enter a symbol.');return;}
  var e=findElementBySymbol(sym);
  document.getElementById('out').innerHTML='<h3>ELEMENT — '+sym.toUpperCase()+'</h3>'
    +(e?'<p style="font-size:24px"><b>'+e[0]+'</b></p><p>Atomic number: '+e[1]+'</p><p>Atomic weight: '+e[2]+'</p>':'<p>Not in the top 20 list — check the full periodic table.</p>');
  document.getElementById('out').style.display='block';
}
