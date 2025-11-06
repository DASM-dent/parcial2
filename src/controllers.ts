import { Request, Response } from 'express';
import {pool} from './db';


export const getData = async (req: Request, res: Response) => {
try {
const result = await pool.query('SELECT * FROM animales ORDER BY id DESC');
res.json(result.rows);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Error al obtener animales' });
}
};


export const postData = async (req: Request, res: Response) => {
try {
const { nombre, especie, edad, propietario, telefono } = req.body;
const query = `INSERT INTO animales (nombre, especie, edad, propietario, telefono)
VALUES ($1, $2, $3, $4, $5) RETURNING *`;
const values = [nombre, especie, edad ? parseInt(edad) : null, propietario, telefono];
const result = await pool.query(query, values);
res.status(201).json(result.rows[0]);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Error al crear animal' });
}
};