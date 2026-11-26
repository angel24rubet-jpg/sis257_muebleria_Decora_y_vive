import api from "@/services/api";

// Listar todos los clientes
export const listarClientes = async () => {
  const { data } = await api.get("/clientes");
  return data;
};

// Listar los ultimos 3 clientes presenciales y virtuales
export const listarClientesRecientes = async () => {
  const { data } = await api.get("/clientes/recientes");
  return data;
};

// Buscar clientes en todos los registros
export const buscarClientesPorTermino = async (termino: string) => {
  const { data } = await api.get("/clientes/buscar", {
    params: { termino },
  });
  return data;
};

// Buscar un cliente por ID
export const buscarCliente = async (id: number) => {
  const { data } = await api.get(`/clientes/${id}`);
  return data;
};

// Registrar un cliente
export const registrarCliente = async (cliente: any) => {
  const { data } = await api.post("/clientes", cliente);
  return data;
};

// Modificar un cliente
export const modificarCliente = async (id: number, cliente: any) => {
  const { data } = await api.patch(`/clientes/${id}`, cliente);
  return data;
};

// Eliminar un cliente
export const eliminarCliente = async (id: number) => {
  const { data } = await api.delete(`/clientes/${id}`);
  return data;
};
