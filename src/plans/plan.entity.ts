import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from '../users/user.entity';

@Entity()
export class Plan {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('text')
  content: string;

  @Column()
  type: 'fitness' | 'nutrition';

  @ManyToOne(() => User, user => user.plans, { onDelete: 'CASCADE' })
  user: User;
}
