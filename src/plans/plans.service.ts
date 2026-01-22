import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Plan } from './plan.entity';
import { User } from 'src/users/user.entity';

@Injectable()
export class PlansService {
  constructor(
    @InjectRepository(Plan)
    private planRepo: Repository<Plan>,
  ) {}

async createPlan(
  type: 'fitness' | 'nutrition',
  content: string,
  user: User,
) {
  const plan = this.planRepo.create({
    type,
    content,
    user,
  });

  return this.planRepo.save(plan);
}



  async getPlans(userId?: string) {
    const query = this.planRepo.createQueryBuilder('plan');
    if (userId) query.where('plan.userId = :userId', { userId });
    return query.orderBy('plan.createdAt', 'DESC').getMany();
  }
}
