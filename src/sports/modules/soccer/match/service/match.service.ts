import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { SoccerMatchRepository } from '../repository/match.repository';
import { SoccerMatch } from '../../../../../schema';

@Injectable()
export class SoccerMatchService {
  constructor(private readonly matchRepo: SoccerMatchRepository) {}

  async create(entity: SoccerMatch) {
    const match = new SoccerMatch(
      entity.id,
      entity.homeTeamId,
      entity.awayTeamId,
      entity.matchDate,
    );
    try {
      return await this.matchRepo.create(match);
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      if (error.code === '23505' || error.number === 2627) {
        throw new ConflictException('The match ID already exists.');
      }
      throw error;
    }
  }

  findAll() {
    return this.matchRepo.findAll();
  }

  findByWeek() {
    return this.matchRepo.findByWeekRange();
  }

  async findOne(id: string) {
    const match = await this.matchRepo.findOne(id);
    if (!match) {
      throw new NotFoundException('Match not found');
    }
    return match;
  }

  async update(id: string, entity: Partial<SoccerMatch>) {
    const match = await this.matchRepo.findOne(id);
    if (!match) {
      throw new NotFoundException('Match not found');
    }
    return await this.matchRepo.update(id, entity);
  }

  async delete(id: string): Promise<void> {
    const match = await this.matchRepo.findOne(id);
    if (!match) {
      throw new NotFoundException('Match not found');
    }
    await this.matchRepo.delete(id);
  }
}
