const express = require("express");
const app = express();
const PORT = 3001
app.use(express.json());

let PRODUTOS = [
    {id: 1, nome: "tecrado game", preco: 150, categoria: "periflerico"},
    {id: 2, nome: "tecrado game1", preco: 150, categoria: "periflerico"},
    {id: 3, nome: "tecrado game2", preco: 150, categoria: "periflerico"},
    {id: 4, nome: "tecrado game3", preco: 150, categoria: "periflerico"},
    {id: 5, nome: "tecrado game4", preco: 150, categoria: "periflerico"}
]

    

app.get("/produtos" , (req, res)=>{
    res.json(PRODUTOS)
})


app.get("/" , (req, res)=>{
    res.json({ok : true, mensagem: "API loja - online"})
})

app.listen(PORT, ()=>{
    console.log(`servidor on https://localhost:${PORT}`)
})