import express, { Request, Response } from "express";

const app = express()
const port = 3000

app.get("/", (req: Request, res: Response) => {
    res.send("We're tracking changes now!")
})

app.listen(port, () => {
    console.log(`Simply Access listening on port ${port}`)
})