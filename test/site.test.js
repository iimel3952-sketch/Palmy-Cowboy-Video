const fs=require("fs"),path=require("path"),R=path.join(__dirname,"..");let fail=0;
for(const f of["index.html","page/watch.html","page/shorts.html","page/lyrics.html","page/about.html","css/style.css","js/app.js","js/data.js","data/videos.json","data/shorts.json","data/lyrics.json","backend/server.js","README.md","GITHUB-UPLOAD.md"])
  if(!fs.existsSync(path.join(R,f))){console.error("MISSING",f);fail++}
const v=JSON.parse(fs.readFileSync(path.join(R,"data/videos.json")));
if(!v.videos.length){console.error("no videos");fail++}
for(const x of v.videos)if(!x.src.startsWith("http")&&!fs.existsSync(path.join(R,x.src))){console.error("missing video file",x.src);fail++}
console.log(fail?"FAIL "+fail:"PASS all files + "+v.videos.length+" videos");process.exit(fail?1:0);
