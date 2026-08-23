import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from "typeorm";
import { Profesor } from "./Profesor";
import { Inscripcion } from "./Inscripcion";

@Entity()
export class Materia {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    nombre!: string;

    @Column()
    horasSemanales!: number;

    // Relación N a 1 con Profesor
    @ManyToOne(() => Profesor, (profesor) => profesor.materias)
    profesor!: Profesor;

    // Relación 1 a N con Inscripcion (La flecha del diagrama apunta de Materia a Inscripción)
    @OneToMany(() => Inscripcion, (inscripcion) => inscripcion.materia)
    inscripciones!: Inscripcion[];
}
