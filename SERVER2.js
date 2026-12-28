const http = require("http");

const server = http.createServer((req,res)=>{ 
    
    
    if(req==about){
        req.end("about page")
    }
    
    if(req==contact){
                req.write("contact page")


    }

    res.end("how are youuu")
});

server.listen(2256,()=>{
    console.log("server started...")
})
