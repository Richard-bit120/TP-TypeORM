import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { Alumno } from "./Alumno";
import { Materia } from "./Materia";

@Entity()
export class Inscripcion {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "date" })
    fecha!: Date;

    @Column()
    estado!: string;

    @Column({ type: "decimal", precision: 4, scale: 2, nullable: true }) // Permite decimales para la nota
    notaFinal!: number;

    // Relación N a 1 con Alumno
    @ManyToOne(() => Alumno, (alumno) => alumno.inscripciones)
    alumno!: Alumno;

    // Relación N a 1 con Materia
    @ManyToOne(() => Materia, (materia) => materia.inscripciones)
    materia!: Materia;
}
