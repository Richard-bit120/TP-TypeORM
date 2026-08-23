import "reflect-metadata";
import { DataSource } from "typeorm";
import { Alumno } from "./entities/Alumno";
import { Inscripcion } from "./entities/Inscripcion";
import { Materia } from "./entities/Materia";
import { Profesor } from "./entities/Profesor";
import { Usuario } from "./entities/Usuario";

export const AppDataSource = new DataSource({
    type: "mysql",                  // Cambiado a mysql
    host: "localhost",
    port: 3306,                     // Puerto estándar de MySQL
    username: "root",               // Cambialo si tu usuario es diferente
    password: "",                   // Poné acá tu contraseña de MySQL (si no tenés, dejalo vacío "")
    database: "universidad_db",
    synchronize: true,              // El truco mágico: crea las tablas solo al arrancar
    logging: true,                  // Te muestra en consola las consultas SQL que ejecuta por detrás
    entities: [Alumno, Inscripcion, Materia, Profesor, Usuario],
    subscribers: [],
    migrations: [],
});
