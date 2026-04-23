const express = require('express');
const {Pool} = require('pg');
const cors = require ('cors');

const app = express();

app.use(express.json());

app.use(cors());


const pool= new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'Sistema_Biblioteca',
    password: '12345678',
    port: 5432
});

//aviso de funcionamiento correcto del API
app.get('/', async(req, res) => {
    try {
        res.json({mensaje: 'api funcionando correctamente!'});
    } catch (error) {
        
    }
});

app.get('/categorias', async(req,res) => {
    try {
        const result= await pool.query('select * from categorias');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
});

app.get('/autores', async(req,res) => {
    try {
        const result= await pool.query('select * from autores');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
});

app.get('/libros', async(req,res) => {
    try {
        const result= await pool.query('select * from libros');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
});

app.get('/estudiantes', async(req,res) => {
    try {
        const result= await pool.query('select * from estudiantes');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
});

app.get('/prestamos', async(req,res) => {
    try {
        const result= await pool.query('select * from prestamos');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
});


//ruta para los post
app.post('/estudiantes', async(req,res)=>{
    try {
        const {nombre, apellidos, grado} =req.body;
        const result= await pool.query(
            'INSERT INTO estudiantes (nombre, apellidos, grado) VALUES ($1, $2)',
            [nombre, apellidos, grado]
        );
        res.json({
            mensaje: "Estudiante agregado correctamente",
            estudiante: result.rows[0]
        });
    } catch (error) {
        res.status(500).json({error: error.message});
    }
});

app.post('/estudiantes', async(req,res)=>{
    try {
        const {nombre, apellidos, grado} =req.body;
        const result= await pool.query(
            'INSERT INTO estudiantes (nombre, apellidos, grado) VALUES ($1, $2)',
            [nombre, apellidos, grado]
        );
        res.json({
            mensaje: "Estudiante agregado correctamente",
            estudiante: result.rows[0]
        });
    } catch (error) {
        res.status(500).json({error: error.message});
    }
});

app.post('/autores', async(req,res)=>{
    try {
        const {nombre, apellidos} =req.body;
        const result= await pool.query(
            'INSERT INTO autores (nombre, apellidos) VALUES ($1, $2)',
            [nombre, apellidos]
        );
        res.json({
            mensaje: "Autor agregado correctamente",
            autores: result.rows[0]
        });
    } catch (error) {
        res.status(500).json({error: error.message});
    }
});

app.delete('/categorias/:id', async(req,res)=>{
    try{
        const{id}=req.params;

        const result=await pool.query(
            'delete from categorias where id=$1 returning *',
            [id]
        );

        if(result.rowCount === 0){
            return res.status(404).json({message: 'categoria no encontrado'});
        }

        res.json({
            message: 'categoria eliminado correctamente',
            categoria: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({error: error.message});
    }
});

app.delete('/autores/:id', async(req,res)=>{
    try{
        const{id}=req.params;

        const result=await pool.query(
            'delete from autores where id=$1 returning *',
            [id]
        );

        if(result.rowCount === 0){
            return res.status(404).json({message: 'autor no encontrado'});
        }

        res.json({
            message: 'Autor eliminado correctamente',
            autor: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({error: error.message});
    }
});

app.delete('/estudiantes/:id', async(req,res)=>{
    try{
        const{id}=req.params;

        const result=await pool.query(
            'delete from estudiantes where id=$1 returning *',
            [id]
        );

        if(result.rowCount === 0){
            return res.status(404).json({message: 'estudiante no encontrado'});
        }

        res.json({
            message: 'estudiante eliminado correctamente',
            estudiante: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({error: error.message});
    }
});


//para saber si esta funcionando
app.listen(3000,() => {
    console.log("servidor corriendo en la ruta http://localhost:3000")
});