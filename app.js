import express from 'express';
const app = express();
const PORT = 3000;

app.use(express.json());

// Lista de tareas en memoria
let tareas = [
    { id: 1, titulo: "Tarea inicial", completada: false }
];

// 1. GET: Ver todas las tareas
app.get('/tareas', (req, res) => {
    res.json(tareas);
});

// 2. POST: Agregar una nueva tarea
app.post('/tareas', (req, res) => {
    const nuevaTarea = {
        id: tareas.length > 0 ? tareas[tareas.length - 1].id + 1 : 1,
        titulo: req.body.titulo,
        completada: false
    };
    tareas.push(nuevaTarea);
    res.status(201).json(nuevaTarea);
});

// 3. PUT: Marcar una tarea como completada
// Usamos :id para recibir el identificador desde la URL
app.put('/tareas/:id', (req, res) => {
    const idParam = parseInt(req.params.id);
    const tarea = tareas.find(t => t.id === idParam);

    if (tarea) {
        tarea.completada = true;
        res.json({ mensaje: "Tarea marcada como completada", tarea });
    } else {
        res.status(404).json({ mensaje: "Tarea no encontrada" });
    }
});

// 4. DELETE: Eliminar una tarea de la lista
app.delete('/tareas/:id', (req, res) => {
    const idParam = parseInt(req.params.id);
    const indice = tareas.findIndex(t => t.id === idParam);

    if (indice !== -1) {
        const tareaEliminada = tareas.splice(indice, 1);
        res.json({ mensaje: "Tarea eliminada correctamente", tarea: tareaEliminada[0] });
    } else {
        res.status(404).json({ mensaje: "No se pudo eliminar: Tarea no encontrada" });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor iniciado en http://localhost:${PORT}`);
});