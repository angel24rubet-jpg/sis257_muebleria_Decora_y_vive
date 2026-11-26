import {
  IsString,
  IsNotEmpty,
  IsEmail,
  MaxLength,
  ValidateIf,
} from "class-validator";

export class CreateClienteDto {
  // Nombres del cliente
  @IsString()
  @IsNotEmpty({ message: "Los nombres son obligatorios" })
  @MaxLength(100)
  nombres: string;

  // Apellidos del cliente
  @IsString()
  @IsNotEmpty({ message: "Los apellidos son obligatorios" })
  @MaxLength(100)
  apellidos: string;

  // Cedula de identidad
  @IsString()
  @IsNotEmpty({ message: "El CI es obligatorio" })
  @MaxLength(20)
  ci: string;

  // Numero de telefono
  @ValidateIf(
    (_obj, value) => value !== "" && value !== null && value !== undefined,
  )
  @IsString()
  @MaxLength(20)
  telefono?: string;

  // Correo electronico
  @ValidateIf(
    (_obj, value) => value !== "" && value !== null && value !== undefined,
  )
  @IsEmail({}, { message: "El correo no es valido" })
  @MaxLength(120)
  correo?: string;

  // Direccion del cliente
  @ValidateIf(
    (_obj, value) => value !== "" && value !== null && value !== undefined,
  )
  @IsString()
  @MaxLength(250)
  direccion?: string;
}
