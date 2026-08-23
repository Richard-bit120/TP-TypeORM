import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Materia } from "./Materia";

@Entity()
export class Profesor {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    nombre!: string;

    @Column()
    apellido!: string;

    @Column()
    legajo!: number;

    // Relación 1 a N con Materia
    @OneToMany(() => Materia, (materia) => materia.profesor)
    materias!: Materia[];
}
