// src/auth/auth.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  [x: string]: any;
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}
async login(username: string, password: string) {
  const user = await this.validateUser(username, password);
  if (!user) {
    throw new Error('Usuario o contraseña incorrectos');
  }

  // Generar token JWT
  const payload = { sub: user.id, username: user.username };
  return {
    access_token: this.jwtService.sign(payload), // jwtService necesita estar inyectado
  };
}
  async register(username: string, password: string) {
    // Verificar si el usuario ya existe
    const existing = await this.userRepo.findOne({ where: { username } });
    if (existing) {
      throw new Error('El usuario ya existe');
    }

    // Hash de la contraseña
    const hash = await bcrypt.hash(password, 10);

    // Crear y guardar el usuario
    const user = this.userRepo.create({ username, password: hash });
    return this.userRepo.save(user);
  }

  async validateUser(username: string, password: string) {
    const user = await this.userRepo.findOne({ where: { username } });
    if (!user) return null;

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return null;

    return user;
  }
}
