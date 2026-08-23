import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn, OneToMany } from "typeorm";
import { Usuario } from "./Usuario";
import { Inscripcion } from "./Inscripcion";

@Entity()
export class Alumno {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    nombre!: string;

    @Column()
    apellido!: string;

    @Column()
    dni!: string;

    @Column({ type: "date" }) // Tipo fecha para MySQL
    fechaNacimiento!: Date;

    // Relación 1 a 1 con Usuario
    @OneToOne(() => Usuario)
    @JoinColumn()
    usuario!: Usuario;

    // Relación 1 a N con Inscripcion
    @OneToMany(() => Inscripcion, (inscripcion) => inscripcion.alumno)
    inscripciones!: Inscripcion[];
}
