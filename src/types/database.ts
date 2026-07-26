export type TipoUsuario = "productor" | "comprador";
export type TipoComprador = "supermercado" | "exportadora" | "agroindustria" | "casino" | "restaurante" | "hotel" | "distribuidor" | "otro";
export type EstadoVerificacion = "pendiente" | "verificado" | "rechazado";
export type EstadoPublicacion = "activa" | "cerrada" | "expirada";

export interface Perfil {
  id: string;
  tipo: TipoUsuario;
  nombre: string;
  rut: string;
  email: string;
  telefono: string;
  region: string | null;
  comuna: string | null;
  foto_url: string | null;
  verificacion_identidad: EstadoVerificacion;
  documento_identidad_url: string | null;
  indice_confiabilidad: number;
  total_calificaciones: number;
  is_admin: boolean;
  es_productor: boolean;
  es_comprador: boolean;
  created_at: string;
  updated_at: string;
}

export interface Productor {
  id: string;
  nombre_predio: string;
  verificacion_predio: EstadoVerificacion;
  documento_predio_url: string | null;
  cultivos_principales: string[] | null;
}

export interface Comprador {
  id: string;
  empresa: string;
  tipo: TipoComprador;
}

export interface Cultivo {
  id: number;
  nombre: string;
  categoria: string;
  created_at: string;
}

export interface Oferta {
  id: string;
  productor_id: string;
  cultivo_id: number;
  variedad: string | null;
  cantidad: number;
  unidad: string;
  precio_por_unidad: number | null;
  region: string;
  comuna: string | null;
  fecha_disponibilidad: string;
  descripcion: string | null;
  fotos: string[] | null;
  estado: EstadoPublicacion;
  created_at: string;
  updated_at: string;
  // Joined
  perfil?: Perfil;
  cultivo?: Cultivo;
}

export interface Necesidad {
  id: string;
  comprador_id: string;
  cultivo_id: number;
  cantidad: number;
  unidad: string;
  region_preferencia: string | null;
  fecha_limite: string;
  descripcion: string | null;
  estado: EstadoPublicacion;
  created_at: string;
  updated_at: string;
  // Joined
  perfil?: Perfil;
  cultivo?: Cultivo;
}

export interface Contacto {
  id: string;
  solicitante_id: string;
  destinatario_id: string;
  oferta_id: string | null;
  necesidad_id: string | null;
  mensaje: string | null;
  calificacion_pendiente: boolean;
  created_at: string;
}

export interface Calificacion {
  id: string;
  contacto_id: string;
  calificador_id: string;
  calificado_id: string;
  cumplimiento: number;
  calidad: number;
  tiempo_respuesta: number;
  experiencia_general: number;
  comentario: string | null;
  created_at: string;
}

export const REGIONES_CHILE = [
  "Arica y Parinacota",
  "Tarapacá",
  "Antofagasta",
  "Atacama",
  "Coquimbo",
  "Valparaíso",
  "Metropolitana",
  "O'Higgins",
  "Maule",
  "Ñuble",
  "Biobío",
  "La Araucanía",
  "Los Ríos",
  "Los Lagos",
  "Aysén",
  "Magallanes",
] as const;

export const TIPOS_COMPRADOR: { value: TipoComprador; label: string }[] = [
  { value: "supermercado", label: "Supermercado" },
  { value: "exportadora", label: "Exportadora" },
  { value: "agroindustria", label: "Agroindustria" },
  { value: "casino", label: "Casino de alimentación" },
  { value: "restaurante", label: "Restaurante" },
  { value: "hotel", label: "Hotel" },
  { value: "distribuidor", label: "Distribuidor mayorista" },
  { value: "otro", label: "Otro" },
];
