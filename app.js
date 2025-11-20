const path = require('path')
const express = require('express')
const app = express()
const port = 3000

const root = path.join(__dirname, 'public')

const jokes = [
    {
        id: 1,
        joke: "Why did the scarecrow win an award?",
        punchline: "Because he was outstanding in his field."
    },
    {
        id: 2,
        joke: "Why did the bicycle fall over?",
        punchline: "Because it was two-tired."
    },
    {
        id: 3,
        joke: "Did you hear about the fire in the shoe factory?",
        punchline: "10,000 soles were lost. The police said some heels started it."
    },
    {
        id: 4,
        joke: "Did you hear the story about the claustrophobic astronaut?",
        punchline: "He just needed some space.",
    },
    {
        id: 5,
        joke: "What do you call a fly with no wings?",
        punchline: "A walk."
    },
    {
        id: 6,
        joke: "What did the buffalo say when his son left?",
        punchline: "Bison!"
    },
    {
        id: 7,
        joke: "What did Blackbeard say when he turned 80?",
        punchline: "'Aye, matey.'"
    },
    {
        id: 8,
        joke: "What's the difference between an outlaw and an in-law?",
        punchline: "Outlaws are wanted."
    },
    {
        id: 9,
        joke: "Have you heard the rumor about butter?",
        punchline: "Never mind, I shouldn’t be spreading it."
    },
    {
        id: 10,
        joke: "Why did the orange go blind?",
        punchline: "Because it was low in Vitamin See."
    }
]

app.use(express.json())
app.use(express.static('public'))

app.get('/', (req, res) => {
    res.sendFile('index.html', { root })
})

app.get('/api/v1/random-joke', (req, res) => { 
    const r = Math.floor(Math.random() * jokes.length)
    res.json(jokes[r])
})

app.get('/api/v1/random-joke/:id', (req, res) => { 
    const { id } = req.params
    const found = jokes.find(p => p.id.toString() === id)
    if (found) res.send(found)
    else res.send({ error: { message: `Could not find joke with id: ${id}` }})
})

app.listen(port, () => console.log(`Listening on port: ${port}`))