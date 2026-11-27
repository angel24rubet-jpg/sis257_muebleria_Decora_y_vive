import {
  IsArray,
  IsInt,
  IsNotEmpty,
  IsString,
  Min,
  Max,
  ValidateNested,
  IsOptional,
  IsNumber,
} from "class-validator";

import { Type } from "class-transformer";

class DetallePedidoDto {
  @IsInt()
  @Min(1)
  id_producto_color: number;

  @IsInt()
  @Min(1)
  cantidad: number;
}

export class CreatePedidoDto {
  @IsString()
  @IsNotEmpty()
  direccion_entrega: string;

  // Coordenadas de entrega
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(-90)
  @Max(90)
  latitud?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(-180)
  @Max(180)
  longitud?: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DetallePedidoDto)
  detalles: DetallePedidoDto[];
}
