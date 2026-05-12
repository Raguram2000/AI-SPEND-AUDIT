import dotenv from "dotenv"

// LOAD ENV VARIABLES FIRST
dotenv.config()

import express from "express"
import mongoose from "mongoose"
import cors from "cors"

import reportRoutes from "./routes/reportRoutes.js"

const app = express()

// MIDDLEWARES
app.use(cors())

app.use(express.json())

// ROUTES
app.use("/api/reports", reportRoutes)


// DATABASE CONNECTION
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {

    console.log(
      "MongoDB Connected"
    )

    app.listen(
      process.env.PORT || 3001,
      () => {

        console.log(
          `Server running on port ${
            process.env.PORT || 3001
          }`
        )

      }
    )

  })
  .catch((err) => {

    console.log(
      "MongoDB Error:",
      err
    )

  })