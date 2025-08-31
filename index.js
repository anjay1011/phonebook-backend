const express = require('express')
const app = express()
const cors = require('cors')

app.use(cors())
app.use(express.static('dist'))

var morgan = require('morgan')
app.use(morgan('tiny'))



const persons = [
  { id: 1, name: 'Arto Hellas', number: '040-123456' },
  { id: 2, name: 'Ada Lovelace', number: '39-44-5323523' },
  { id: 3, name: 'Dan Abramov', number: '12-43-234345' },
  { id: 4, name: 'Mary Poppendieck', number: '39-23-6423122' }
]

app.get('/api/persons', (req, res) => {
  res.json(persons)
})

app.get('/info', (req, res) => {
  res.send(`<p>Phonebook has info for ${persons.length} people</p><p>${new Date()}</p>`)
})

app.get('/api/persons/:id', (req, res) => {
    const person = persons.find(person => person.id === Number(req.params.id))
    if (person) {
        res.json(person)
    } else {
        res.status(404).send({ error: 'Person not found' })
    }
})

app.delete('/api/persons/:id', (req, res) => {
    const personIndex = persons.findIndex(person => person.id === Number(req.params.id))
    if (personIndex !== -1) {
        persons.splice(personIndex, 1)
        res.status(204).end()
    } else {
        res.status(404).send({ error: 'Person not found' })
    }
})

app.post('/api/persons', (req, res) => {
    console.log('Request Body:', req.body)
    const newPerson = req.body
    if (!newPerson.name) {
        return res.status(400).send({ error: 'Name is required' })
    }
    if( !newPerson.number) {
        return res.status(400).send({ error: 'Number is required' })
    }

    if (persons.find(p => p.name === newPerson.name)) {
        return res.status(400).send({ error: 'Name must be unique' })
    }

    newPerson.id = persons.length > 0 ? Math.max(...persons.map(p => p.id)) + 1 : 1
    persons.push(newPerson)
    res.status(201).json(newPerson)
})


    

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
