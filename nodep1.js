var h1=require ('http')
h1.createServer(function(req,res){
    res.writeHead (200,{'content-type': 'text/html'});
    res.write ('<h4> Hello World </h4>')
}).listen(8081)
console.log ("server is running...")