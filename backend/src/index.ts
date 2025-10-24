import express, { Request, Response } from 'express';

const app = express();
const port = 3000;

app.get('/api/', (req: Request, res: Response) => {
    res.send('Simply Access is now ready to be dockerized!');
});

app.listen(port, () => {
    console.log(`Simply Access listening on port ${port}`);
});
