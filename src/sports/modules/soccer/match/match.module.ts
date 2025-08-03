import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SoccerMatch } from '../../../../schema';
import { SoccerMatchRepository } from './repository/match.repository';
import { SoccerMatchService } from './service/match.service';
import { SoccerMatchController } from './controllers/match.controller';

@Module({
  imports: [TypeOrmModule.forFeature([SoccerMatch])],
  controllers: [SoccerMatchController],
  providers: [SoccerMatchRepository, SoccerMatchService],
  exports: [SoccerMatchService],
})
export class SoccerMatchModule {}
