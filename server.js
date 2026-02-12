const { error } = require('console');
const express = require('express');
const { parse } = require('path');
const { title } = require('process');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }))
app.use(express.json());

app.get('/' ,(req, res)=>{
    res.send('Hello, Express!')
})

app.get('/user/:id', (req, res)=>{
    res.json({id: req.params.id});
})

app.get('/book/:author/:title', (req, res)=>{
    res.json({author: req.params.author, title: req.params.title});
})

app.get('/search', (req, res)=>{
    res.json({queru: req.query.q || null, limit: req.query.limit || null});
})

app.post('/echo', (req, res)=>{
    res.json(req.body);
})

app.post('/form', (req, res)=>{
    res.json(req.body);
})

app.get('/data',(req,res)=>{
    res.json({method: "GET"});
})
app.post('/data',(req,res)=>{
    res.json({method: "POST", body: req.body});
})

app.get('/check/:number', (req, res)=>{
    if(parseInt(req.params.number)%2==0){
        res.json({result: 'even'})
    }else{
        res.json({result: 'odd'});
    }
})

app.post('/analyze', (req,res)=>{
    let sum = 0;
    let length = req.body.text.length;
    for(let i = 0; i<req.body.numbers.length; i+=1){
        sum+=req.body.numbers[i];
    }
    let average = Math.floor((sum + length)/(1+req.body.numbers.length));
    res.json({
        length: length,
        sum: sum,
        average: average
    })
})

app.get('/calc/:operation/:a/:b',(req,res)=>{
    switch(req.params.operation){
        case "add":
            res.json({result: parseInt(req.params.a) + parseInt(req.params.b)});
            break;
        case "sub":
            res.json({result: parseInt(req.params.a) - parseInt(req.params.b)});
            break;
        case "mul":
            res.json({result: parseInt(req.params.a) * parseInt(req.params.b)});
            break;
        case "div":
            res.json({result: parseInt(req.params.a) / parseInt(req.params.b)});
            break;
        default:
            res.json({error: 'Unknown operation'});
            break;
    }
})

app.listen(3000, ()=>{
    console.log("Сервер запущен, Порт 3000");
})

