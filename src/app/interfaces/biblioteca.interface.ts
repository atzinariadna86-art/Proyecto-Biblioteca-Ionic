// Define la estructura de tus datos según las Reglas del Proyecto
export interface Libro {
    isbn: string;
    titulo: string;
    autor: string;
    genero: string;
}

export interface Usuario {
    id_usuario: number;
    nombre: string;
    correo: string;
}

export interface Aviso {
    id_aviso?: number;
    fecha_envio: string;
    contenido: string;
}