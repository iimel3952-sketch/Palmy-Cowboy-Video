// Palmy Cowboy Video backend — no dependencies. Run: node backend/server.js  (PORT=8080)
const http=require("http"),fs=require("fs"),path=require("path");
const ROOT=path.join(__dirname,".."),PORT=process.env.PORT||8080;
const viewsFile=path.join(__dirname,"views.json");
let views={};try{views=JSON.parse(fs.readFileSync(viewsFile))}catch(e){}
const types={".html":"text/html",".css":"text/css",".js":"text/javascript",".json":"application/json",".jpg":"image/jpeg",".png":"image/png",".mp4":"video/mp4",".md":"text/plain"};
const json=(res,o)=>{res.writeHead(200,{"Content-Type":"application/json","Access-Control-Allow-Origin":"*"});res.end(JSON.stringify(o))};
http.createServer((req,res)=>{
 const u=new URL(req.url,"http://x");
 if(u.pathname==="/api/health")return json(res,{ok:true,app:"Palmy-Cowboy-Video"});
 for(const n of["videos","shorts","lyrics"])if(u.pathname==="/api/"+n)
   return json(res,JSON.parse(fs.readFileSync(path.join(ROOT,"data",n+".json"))));
 if(u.pathname==="/api/views"&&req.method==="POST"){let b="";req.on("data",c=>b+=c);req.on("end",()=>{
   try{const{id}=JSON.parse(b);views[id]=(views[id]||0)+1;fs.writeFileSync(viewsFile,JSON.stringify(views,null,2))}catch(e){}
   json(res,{ok:true,views})});return}
 if(u.pathname==="/api/views")return json(res,{views});
 let f=path.join(ROOT,u.pathname==="/"?"index.html":u.pathname);
 if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end("Not found")}
 res.writeHead(200,{"Content-Type":types[path.extname(f)]||"application/octet-stream"});fs.createReadStream(f).pipe(res);
}).listen(PORT,()=>console.log("Palmy Cowboy Video on http://localhost:"+PORT));
