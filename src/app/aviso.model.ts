// Esta es la estructura que tendran mis publicaciones
export interface Aviso {
    id: number;          // Un numero para identificar cada aviso
    titulo: string;      // El titulo que pone el usuario
    descripcion: string; // El detalle de la publicacion
    fecha: Date;         // La fecha que se pondra automatica
    foto: string;        // Aqui guardaremos la imagen de la camara
}