import express, { Request, Response } from 'express'
import { IResponse } from './types';

const app = express();
const PORT = 3000;

// Middleware para que o Express consiga ler o body de requisições JSON
app.use(express.json())

app.get('/', (req: Request, res: Response) => {
  

    res.status(200).json({message: "Hello World!"})
})

app.get("/users", (req: Request, res: Response) => {
    res.status(200).json({ 
        data:{
            infos: {
                users: [
                    {  name: "Hugo", age: 28 },
                    {  name: "Daniel", age: 34 },
                    {  name: "Adriana", age: 56 }
                ]
            }
        }, 
        message: "Lista de usuários" 
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})