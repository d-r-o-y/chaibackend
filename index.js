require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/teitter', (req, res)=>{
    res.send('dhritidotcom')
})

app.get('/login', (req, res) => {
    res.send('<h1>please login at chai aur code</h1>')
})

app.get('/youtube', (req, res) =>{
    res.send('<h2>Dhriti did it!!</h2>')
})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
// (C:\Users\User/.ssh/id_ed25519)
/*
Your identification has been saved in C:\Users\User/.ssh/id_ed25519
Your public key has been saved in C:\Users\User/.ssh/id_ed25519.pub
The key fingerprint is:
SHA256:AvSo+QifjWkMKkmPbLo4EaPrwtABH1F8ko7+YxrRzYk user@LAPTOP-U2019AQ6
The key's randomart image is:
+--[ED25519 256]--+
|  .+o.           |
|. ..+o.          |
| o +oo.          |
|o ++.= .         |
|+*+.E = S        |
|B*=O   .         |
|**Xoo            |
|Oo .+            |
|*+.o .           |
+----[SHA256]-----+
*/
