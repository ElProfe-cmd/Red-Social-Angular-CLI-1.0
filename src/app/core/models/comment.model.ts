/**
 * Interfaz que define la estructura de un Comentario
 */
export interface Comment {
  id: string;
  postId: string; // ID de la publicación a la que pertenece
  userId: string; // ID del usuario que comentó
  username: string; // Nombre del usuario
  userAvatar?: string; // Avatar del usuario
  content: string;
  likes: string[]; // Array de IDs de usuarios que dieron like al comentario
  createdAt: Date;
  updatedAt?: Date;
}

/**
 * Interfaz para crear un nuevo comentario
 */
export interface CreateComment {
  postId: string;
  content: string;
}

/**
 * Interfaz para actualizar un comentario
 */
export interface UpdateComment {
  content: string;
}
