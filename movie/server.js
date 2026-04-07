import express from "express"

const app = express()

app.use(express.json())

let movies = []

app.get("/movies", (req, res) => {
  const { rating } = req.query
  if (rating) {
    const filtered = movies.filter(m => m.rating == rating)
    return res.json(filtered)
  }
  res.json(movies)
})

app.post("/movies", (req, res) => {
  const movie = { id: Date.now(), ...req.body }
  movies.push(movie)
  res.status(201).json(movie)
})

app.patch("/movies/:id", (req, res) => {
  const id = Number(req.params.id)
  const movie = movies.find(m => m.id === id)
  if (!movie) return res.status(404).send("Not Found")
  Object.assign(movie, req.body)
  res.json(movie)
})

app.delete("/movies/:id", (req, res) => {
  const id = Number(req.params.id)
  movies = movies.filter(m => m.id !== id)
  res.send("Deleted")
})

app.listen(3000)