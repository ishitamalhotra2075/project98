const http = require('http')


//creating server 

const server = http.createServer((req, res) =>
{
    res.writeHead(200, {'content-type' : 'application/json'})
    const data = {
        name :"abc",
        course :"cse"
    }
    res.end(JSON.stringify(data))
})

server.listen(3000, () =>
{
    console.log("server running")
})