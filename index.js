require('dotenv').config()

const express = require('express')
const app = express()
const cors = require('cors')
// const mongoose = require('mongoose')
const Person = require('./models/person')



app.use(cors())
app.use(express.static('dist'))
app.use(express.json())

var morgan = require('morgan')
app.use(morgan('tiny'))







app.get('/api/persons', (req, res) => {
  Person.find({}).then(persons => {
    res.json(persons)
  })
})

app.get('/info', (req, res) => {
  Person.countDocuments({}).then(count => {
    res.send(`<p>Phonebook has info for ${count} people</p><p>${new Date()}</p>`)
  })
})

app.get('/api/persons/:id', (req, res) => {
  Person.findById(req.params.id)
    .then(person => {
      if (person) {
        res.json(person)
      } else {
        res.status(404).send({ error: 'Person not found' })
      }
    })
    .catch(error => next(error))
})

app.delete('/api/persons/:id', (req, res, next) => {
  Person.findByIdAndDelete(req.params.id)
    .then(result => {
      if (result) {
        res.status(204).end()
      } else {
        res.status(404).send({ error: 'Person not found' })
      }
    })
    .catch(error => next(error))
})



app.post('/api/persons', (req, res) => {
  const { name, number } = req.body
  if (!name) {
    return res.status(400).send({ error: 'Name is required' })
  }
  if (!number) {
    return res.status(400).send({ error: 'Number is required' })
  }

  Person.findOne({ name }).then(existing => {
    if (existing) {
      return res.status(400).send({ error: 'Name must be unique' })
    }

    const person = new Person({ name, number })
    person.save().then(savedPerson => {
      res.status(201).json(savedPerson)
    })
  })
})

app.put('/api/persons/:id', (req, res, next) => {
  const { number } = req.body

  if (!number) {
    return res.status(400).send({ error: 'Number is required' })
  }

  Person.findByIdAndUpdate(
    req.params.id,
    { number },
    { new: true, runValidators: true, context: 'query' }
  )
    .then(updatedPerson => {
      if (updatedPerson) {
        res.json(updatedPerson)
      } else {
        res.status(404).send({ error: 'Person not found' })
      }
    })
    .catch(error => next(error))
})

const errorHandler = (error, req, res, next) => {
  console.error(error.message)
  if (error.name === 'CastError') {
    return res.status(400).send({ error: 'Malformatted id' })
  } else if (error.name === 'ValidationError') {
    return res.status(400).send({ error: error.message })
  }
  next(error)
}

app.use(errorHandler)

const PORT = process.env.PORT 
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
