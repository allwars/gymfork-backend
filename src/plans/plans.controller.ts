import { Controller, Post, Body, UseGuards, Req, BadRequestException } from '@nestjs/common';
import { PlansService } from './plans.service';
import { JwtAuthGuard } from '../auth/jwt.guard';
import type { Request } from 'express';
import { User } from 'src/users/user.entity';

@Controller('plans')
export class PlansController {
  constructor(private readonly plansService: PlansService) {}

  @UseGuards(JwtAuthGuard) // Protege la ruta, solo usuarios logueados
  @Post('create')
  async createPlan(
    @Body() body: { type: string; content: string },
    @Req() req: Request,
  ) {
    // Validación del tipo de plan
    if (body.type !== 'fitness' && body.type !== 'nutrition') {
      throw new BadRequestException('Tipo inválido');
    }

    const type = body.type;

    // Obtenemos el usuario autenticado desde el request
  const user = req.user as User;
return this.plansService.createPlan(type, body.content, user);

  }
}
