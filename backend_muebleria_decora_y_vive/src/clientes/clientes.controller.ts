import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  Query,
} from "@nestjs/common";

import { ClientesService } from "./clientes.service";
import { CreateClienteDto } from "./dto/create-cliente.dto";
import { UpdateClienteDto } from "./dto/update-cliente.dto";

@Controller("clientes")
export class ClientesController {
  constructor(private readonly clientesService: ClientesService) {}

  // Registrar un cliente
  @Post()
  create(@Body() createClienteDto: CreateClienteDto) {
    return this.clientesService.create(createClienteDto);
  }

  // Listar los ultimos 3 clientes de cada origen
  @Get("recientes")
  findRecent() {
    return this.clientesService.findRecent();
  }

  // Buscar clientes en todos los registros
  @Get("buscar")
  search(@Query("termino") termino: string) {
    return this.clientesService.search(termino);
  }

  // Listar todos los clientes
  @Get()
  findAll() {
    return this.clientesService.findAll();
  }

  // Buscar un cliente por ID
  @Get(":id")
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.clientesService.findOne(id);
  }

  // Actualizar un cliente
  @Patch(":id")
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateClienteDto: UpdateClienteDto,
  ) {
    return this.clientesService.update(id, updateClienteDto);
  }

  // Eliminar un cliente
  @Delete(":id")
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.clientesService.remove(id);
  }
}
