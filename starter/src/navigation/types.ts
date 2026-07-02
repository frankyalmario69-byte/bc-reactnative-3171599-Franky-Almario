// src/navigation/types.ts
// Tipos de los parámetros de navegación del proyecto.

export type RootStackParamList = {
  // Lista principal de paquetes
  Home: undefined;
  // Detalle — recibe el id y el código de tracking para el header
  Detail: { id: string | number; name: string };
  // Formulario de registro de un nuevo paquete
  Create: undefined;
};
