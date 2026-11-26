import {
  Injectable,
  NotFoundException,
  ConflictException,
} from "@nestjs/common";

import { InjectRepository } from "@nestjs/typeorm";
import { Repository, ILike } from "typeorm";

import { Cliente } from "./entities/cliente.entity";
import { Usuario } from "../usuarios/entities/usuario.entity";
import { CreateClienteDto } from "./dto/create-cliente.dto";
import { UpdateClienteDto } from "./dto/update-cliente.dto";

@Injectable()
export class ClientesService {
  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,

    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
  ) {}

  // Registrar un cliente
  async create(createClienteDto: CreateClienteDto) {
    const clienteExistente = await this.clienteRepository.findOneBy({
      ci: createClienteDto.ci,
    });

    if (clienteExistente) {
      throw new ConflictException("El CI ya esta registrado");
    }

    const cliente = this.clienteRepository.create(createClienteDto);

    return await this.clienteRepository.save(cliente);
  }

  // Listar todos los clientes
  async findAll() {
    const clientesPresenciales = await this.clienteRepository.find();

    const clientesVirtuales = await this.usuarioRepository.find({
      where: { rol: "CLIENTE" },
      select: {
        id_usuario: true,
        nombres: true,
        apellidos: true,
        ci: true,
        telefono: true,
        nombre_completo: true,
        correo: true,
        estado: true,
        fecha_registro: true,
      },
    });

    const presenciales = clientesPresenciales.map((cliente) => ({
      ...cliente,
      origen: "PRESENCIAL",
    }));

    const virtuales = clientesVirtuales.map((usuario) => ({
      id_cliente: null,
      id_usuario: usuario.id_usuario,
      nombres: usuario.nombres,
      apellidos: usuario.apellidos,
      ci: usuario.ci,
      telefono: usuario.telefono,
      correo: usuario.correo,
      direccion: null,
      estado: usuario.estado,
      fecha_registro: usuario.fecha_registro,
      origen: "VIRTUAL",
    }));

    return [...presenciales, ...virtuales];
  }

  // Mostrar los ultimos 3 clientes de cada origen
  async findRecent() {
    const clientesPresenciales = await this.clienteRepository.find({
      order: { fecha_registro: "DESC" },
      take: 3,
    });

    const clientesVirtuales = await this.usuarioRepository.find({
      where: { rol: "CLIENTE" },
      select: {
        id_usuario: true,
        nombres: true,
        apellidos: true,
        ci: true,
        telefono: true,
        nombre_completo: true,
        correo: true,
        estado: true,
        fecha_registro: true,
      },
      order: { fecha_registro: "DESC" },
      take: 3,
    });

    const presenciales = clientesPresenciales.map((cliente) => ({
      ...cliente,
      origen: "PRESENCIAL",
    }));

    const virtuales = clientesVirtuales.map((usuario) => ({
      id_cliente: null,
      id_usuario: usuario.id_usuario,
      nombres: usuario.nombres,
      apellidos: usuario.apellidos,
      ci: usuario.ci,
      telefono: usuario.telefono,
      correo: usuario.correo,
      direccion: null,
      estado: usuario.estado,
      fecha_registro: usuario.fecha_registro,
      origen: "VIRTUAL",
    }));

    return [...presenciales, ...virtuales].sort(
      (a, b) =>
        new Date(b.fecha_registro).getTime() -
        new Date(a.fecha_registro).getTime(),
    );
  }

  // Buscar clientes en todos los registros
  async search(termino: string) {
    const busqueda = termino?.trim();

    if (!busqueda) {
      return this.findRecent();
    }

    const filtro = ILike(`%${busqueda}%`);

    const [clientesPresenciales, clientesVirtuales] = await Promise.all([
      this.clienteRepository.find({
        where: [
          { nombres: filtro },
          { apellidos: filtro },
          { ci: filtro },
          { telefono: filtro },
        ],
        order: { fecha_registro: "DESC" },
      }),

      this.usuarioRepository.find({
        where: [
          { rol: "CLIENTE", nombres: filtro },
          { rol: "CLIENTE", apellidos: filtro },
          { rol: "CLIENTE", ci: filtro },
          { rol: "CLIENTE", telefono: filtro },
        ],
        select: {
          id_usuario: true,
          nombres: true,
          apellidos: true,
          ci: true,
          telefono: true,
          nombre_completo: true,
          correo: true,
          estado: true,
          fecha_registro: true,
        },
        order: { fecha_registro: "DESC" },
      }),
    ]);

    const presenciales = clientesPresenciales.map((cliente) => ({
      ...cliente,
      origen: "PRESENCIAL",
    }));

    const virtuales = clientesVirtuales.map((usuario) => ({
      id_cliente: null,
      id_usuario: usuario.id_usuario,
      nombres: usuario.nombres,
      apellidos: usuario.apellidos,
      ci: usuario.ci,
      telefono: usuario.telefono,
      correo: usuario.correo,
      direccion: null,
      estado: usuario.estado,
      fecha_registro: usuario.fecha_registro,
      origen: "VIRTUAL",
    }));

    return [...presenciales, ...virtuales].sort(
      (a, b) =>
        new Date(b.fecha_registro).getTime() -
        new Date(a.fecha_registro).getTime(),
    );
  }

  // Buscar un cliente por ID
  async findOne(id: number) {
    const cliente = await this.clienteRepository.findOneBy({
      id_cliente: id,
    });

    if (!cliente) {
      throw new NotFoundException(`Cliente con ID ${id} no encontrado`);
    }

    return cliente;
  }

  // Actualizar un cliente
  async update(id: number, updateClienteDto: UpdateClienteDto) {
    const cliente = await this.findOne(id);

    if (updateClienteDto.ci && updateClienteDto.ci !== cliente.ci) {
      const clienteExistente = await this.clienteRepository.findOneBy({
        ci: updateClienteDto.ci,
      });

      if (clienteExistente) {
        throw new ConflictException("El CI ya esta registrado");
      }
    }

    Object.assign(cliente, updateClienteDto);

    cliente.fecha_modificacion = new Date();

    return await this.clienteRepository.save(cliente);
  }

  // Eliminar un cliente
  async remove(id: number) {
    const cliente = await this.findOne(id);

    cliente.estado = false;
    cliente.fecha_modificacion = new Date();
    cliente.fecha_eliminacion = new Date();

    await this.clienteRepository.save(cliente);

    return {
      mensaje: "Cliente eliminado correctamente",
    };
  }
}
