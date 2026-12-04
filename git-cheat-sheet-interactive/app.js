
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var GIT_COMMANDS=[
 ['git init','Start a new repo'],
 ['git clone <url>','Copy a remote repo'],
 ['git status','Show what changed'],
 ['git add .','Stage all changes'],
 ['git commit -m "msg"','Save a snapshot'],
 ['git push','Send commits to the remote'],
 ['git pull','Get the latest from the remote'],
 ['git branch','List branches'],
 ['git checkout -b <name>','Make and switch to a branch'],
 ['git merge <branch>','Merge a branch in'],
 ['git log --oneline','Short history'],
 ['git stash','Shelve changes for later'],
];
function gitSearch(q){
  q=q.toLowerCase();
  return GIT_COMMANDS.filter(function(c){return c[0].toLowerCase().indexOf(q)!==-1 || c[1].toLowerCase().indexOf(q)!==-1;});
}
function filterGit(){
  var q=document.getElementById('q').value;
  var list=gitSearch(q);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">GIT COMMANDS</h3><ul>'+list.map(function(c){return '<li><b>'+c[0]+'</b> — '+c[1]+'</li>';}).join('')+'</ul>';
}
filterGit();
