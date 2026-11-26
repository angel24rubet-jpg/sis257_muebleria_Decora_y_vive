import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from "typeorm";

@Entity("clientes")
export class Cliente {
  @PrimaryGeneratedColumn({ name: "id_cliente" })
  id_cliente: number;

  // Nombres del cliente
  @Column({ type: "varchar", length: 100, nullable: false })
  nombres: string;

  // Apellidos del cliente
  @Column({ type: "varchar", length: 100, nullable: false })
  apellidos: string;

  // Cedula de identidad
  @Column({ type: "varchar", length: 20, unique: true, nullable: false })
  ci: string;

  // Numero de telefono
  @Column({ type: "varchar", length: 20, nullable: true })
  telefono: string | null;

  // Correo electronico
  @Column({ type: "varchar", length: 120, nullable: true })
  correo: string | null;

  // Direccion del cliente
  @Column({ type: "varchar", length: 250, nullable: true })
  direccion: string | null;

  // Estado del cliente
  @Column({ type: "boolean", default: true })
  estado: boolean;

  // Fecha de registro
  @CreateDateColumn({
    name: "fecha_registro",
    type: "timestamp",
    default: () => "CURRENT_TIMESTAMP",
  })
  fecha_registro: Date;

  // Fecha de modificacion
  @Column({
    name: "fecha_modificacion",
    type: "timestamp",
    nullable: true,
    default: null,
  })
  fecha_modificacion: Date | null;
  // Fecha de eliminacion
  @Column({
    name: "fecha_eliminacion",
    type: "timestamp",
    nullable: true,
  })
  fecha_eliminacion: Date | null;
}
