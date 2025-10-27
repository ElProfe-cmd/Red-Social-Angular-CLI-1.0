/**
 * Interfaz que define la estructura de una Publicación
 */
export interface Post {
  id: string;
  userId: string; // ID del usuario que creó la publicación
  username: string; // Nombre del usuario (desnormalizado para facilitar la visualización)
  userAvatar?: string; // Avatar del usuario
  content: string;
  image?: string; // URL de imagen opcional
  likes: string[]; // Array de IDs de usuarios que dieron like
  commentCount: number; // Contador de comentarios
  createdAt: Date;
  updatedAt?: Date;
}

/**
 * Interfaz para crear una nueva publicación
 */
export interface CreatePost {
  content: string;
  image?: string;
}

/**
 * Interfaz para actualizar una publicación
 */
export interface UpdatePost {
  content?: string;
  image?: string;
}
