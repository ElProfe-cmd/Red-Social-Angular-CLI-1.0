/**
 * Interfaz que define la estructura de un Usuario
 */
export interface User {
  id: string;
  username: string;
  email: string;
  password?: string; // Opcional, no se debe exponer en respuestas
  fullName: string;
  bio?: string;
  avatar?: string;
  coverPhoto?: string;
  followers: string[]; // Array de IDs de usuarios que siguen a este usuario
  following: string[]; // Array de IDs de usuarios que este usuario sigue
  createdAt: Date;
  updatedAt?: Date;
}

/**
 * Interfaz para el registro de nuevos usuarios
 */
export interface UserRegistration {
  username: string;
  email: string;
  password: string;
  fullName: string;
}

/**
 * Interfaz para la actualización de perfil
 */
export interface UserUpdate {
  fullName?: string;
  bio?: string;
  avatar?: string;
  coverPhoto?: string;
}
