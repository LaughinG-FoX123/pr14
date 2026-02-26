const express = require('express');
const { sep } = require('node:path');

const app = express()

app.use(express.json());

// 1
app.get('/echo', (req, res) => {
    const text =  req.query.text
    res.json( { text: text } )
})

// 2
app.get('/length/:text', (req, res) => {
    const textLength =  req.params.text.length
    res.json( { length: textLength } )
})

// 3
app.get('/reverse', (req, res) => {
    const text =  req.query.text

    const textArray = text.split('')
    textArray.reverse()

    const reversetext = textArray.join('')

    res.json( { reversed: reversetext } )
})

// 4
app.get('/case/:text/:type', (req, res) => {
    const text =  req.params.text
    const type =  req.params.type    

    if (type == 'upper') {
        res.json( { result: text.toUpperCase() } )
    } else if (type == 'lower') {
        res.json( { result: text.toLowerCase() } )
    } else {
        res.send('ты совсем дурак')
    }
})

// 5
app.get('/count-chars/:text/:char', (req, res) => {
    const text =  req.params.text
    const char =  req.params.char

    const textArray = text.split('')

    let numOfChars = 0

    for(const curElm of textArray) {
        if(curElm == char) 
            numOfChars++
    }
    res.json( { count: numOfChars } )
})

// 6
app.post('/trim', (req, res) => {
    const text =  req.body.text
    res.json( {trimmed: text.trim()})
})

// 7
app.put('/replace/:text/:search/:replace', (req, res) => {
    const text =  req.params.text
    const seacrh =  req.params.search
    const replace =  req.params.replace

    const newText = text.replaceAll(seacrh, replace)

    res.json( {result: newText})
})

// 8
app.get('/palindrome/:text', (req, res) => {
    const text =  req.params.text.replaceAll(' ', '').replaceAll(',', '').replaceAll('.', '').replaceAll('-', '-').toLowerCase()
    const reversedText = text.split('').reverse().join('')
    if (text == reversedText){
        res.json( {isPalindrome: true})
    }
    else {
        res.json( {isPalindrome: false})
    }
})

// 9
app.get('/words/:text', (req, res) => {
    const text =  req.params.text
    res.json( { words: text.split(' ') } )
})

// 10
app.post('/concat/:separator', (req, res) => {
    const strings =  req.body.strings
    const separator = req.params.separator

    if (separator !== '') {
        res.json(strings.join(separator))
    } else {
        res.json(strings.join(' '))
    }
})

// 11
app.get('/caesar/:text/:shift/:action', (req, res) => {
    const text = req.params.text
    const shift = req.params.shift
    const action = req.params.action
    
    
})

// 12
app.get('/char-stats/:text', (req, res) => {
    const text = req.params.text.toLowerCase()
    let result = {}
    
    for (const elm of text) {
        if (result.hasOwnProperty(elm)) {
            result[elm] += 1
        } else {
            result[elm] = 1
        }
    }

    res.json( {stats: result} )
})

// 13
const standardEmailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
app.get('/validate-email/:email', (req, res) => {
    const email = req.params.email
    res.json({isValid: standardEmailRegex.test(email)})
})

// 14
app.get('/random-string/:length/:charset', (req, res) => {
    const length = req.params.length
    const charset = req.params.charset

    if (charset == '') {
        res.json({ randomString: genRundStr('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', length)})
    } else {
        res.json({ randomString: genRundStr(charset, length)})
    }
})


function genRundStr(charset, length) {
    let str = ``
    const charsetArray = charset.split('')
    for(let i = 0; i < length; i++) {
        str += charset[randNam(0, charsetArray.length)]
    }
    return str
}

function randNam(start, end) {
    return Math.floor(Math.random()*end+start)
}


// 15
app.put('/regex-replace/:text/:patern/:replacement', (req, res) => {
    const text = req.params.text
    const patern = req.params.patern
    const replacement = req.params.replacement

    res.json({result: text.replaceAll(patern, replacement)})
})













app.listen(3000, () => {
    console.log("Hello, server!")
})