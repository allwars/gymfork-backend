import { Injectable } from '@nestjs/common';
import { PlansService } from '../plans/plans.service';
import OpenAI from 'openai'; // Asegúrate de tener la versión correcta
import { FITNESS_PROMPT } from './prompts/fitness.prompt';
import { NUTRITION_PROMPT } from './prompts/nutrition.prompt';

@Injectable()
export class AiService {
  private openai: OpenAI; // ⚡ Aquí declaramos la propiedad

 constructor(private planService: PlansService) {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY no está definido');
    }

    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    }); 
  }

  async generateFitness(data: any,  userId: number) {
    const response = await this.openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: FITNESS_PROMPT(data) }], 
    });

    const planText = response.choices[0].message?.content || 'No se generó plan';

    await this.planService.createPlan('fitness', planText, data.userId);

    return { plan: planText };
  }

  async generateNutrition(data: any, userId: number) {
    const response = await this.openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: NUTRITION_PROMPT(data) }],
    });

    const planText = response.choices[0].message?.content || 'No se generó plan';

    await this.planService.createPlan('nutrition', planText, data.userId);

    return { plan: planText };
  }
}
