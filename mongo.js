const mongoose = require('mongoose')

if (process.argv.length < 3) {
  console.log('give password as argument')
  process.exit(1)
}

const password = process.argv[2]

const url = `mongodb+srv://ayushjuventus2830_db_user:${password}@cluster0.eydpw0j.mongodb.net/phonebookApp?retryWrites=true&w=majority&appName=Cluster0`

mongoose.set('strictQuery',false)

mongoose.connect(url)

const personSchema = new mongoose.Schema({
  name: String,
  number: String,
})

const Person = mongoose.model('Person', personSchema)

const person = new Person({
  name: 'Alisha Anshu',
  number: '123-45856-7890',
})

// Person.find({}).then(result => {
//   result.forEach(person => {
//     console.log(person)
//   })
//   mongoose.connection.close()
// })

person.save().then(result => {
  console.log('phone number saved!')
  mongoose.connection.close()
})

// if(process.argv.length === 3) {
//     Person.find({}).then(result => { 
//          console.log('phonebook:')
//          result.forEach(person => {
//              console.log(`${person.name} ${person.number}`)
//          })

//          mongoose.connection.close()
//     })
// }
// else if(process.argv.length === 5){
//         const name = process.argv[3]
//         const number = process.argv[4]

//         const note = new Note ({
//             name : name,
//             number : number
//         })

//         Person.save().then(result => {
//             console.log(`added ${name} with phone-number ${number} to phonebook`)
//             mongoose.connection.close()
//         })
// }
// else
// {
//     console.log('Invalid number of arguments.')
// }
