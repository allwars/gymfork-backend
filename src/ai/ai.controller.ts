import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import { AiService } from './ai.service';
import { JwtAuthGuard } from '../auth/jwt.guard';
import type { Request } from 'express';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @UseGuards(JwtAuthGuard)
  @Post('fitness-plan')
  async generateFitnessPlan(
    @Body() body: { goals: string },
    @Req() req: Request,
  ) {
    const user = req.user as { id: number };
    return this.aiService.generateFitness(body.goals, user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Post('nutrition-plan')
  async generateNutritionPlan(
    @Body() body: { goals: string },
    @Req() req: Request,
  ) {
    const user = req.user as { id: number };
    return this.aiService.generateNutrition(body.goals, user.id);
  }
}
