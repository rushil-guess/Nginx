const express=require('express')
const path=require('path')
const app=express()
const port=3000
console.log(process.env.APP_NAME)
app.use('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'index.html'))
})
app.listen(port,()=>{
    console.log(`listening ${process.env.APP_NAME}`)
})
