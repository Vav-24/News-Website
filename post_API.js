const express = require('express')
const bodyParser = require('body-parser')
const app = express()
const port = 3004

app.use(bodyParser.json())

app.post('/', (req, res)=>{
let {name} = req.body
res.send(`<h1>${name}</h1>`)
})

app.listen(port, ()=>{
    console.log(`Your app is running on port ${port}`)
})