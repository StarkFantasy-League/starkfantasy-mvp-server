import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
} from '@nestjs/common';
import { SoccerMatchService } from '../service/match.service';
import { SoccerMatch } from '../../../../../schema';

@Controller('soccer-match')
export class SoccerMatchController {
  constructor(private readonly matchService: SoccerMatchService) {}

  @Post()
  create(@Body() dto: SoccerMatch) {
    return this.matchService.create(dto);
  }

  @Get()
  findAll() {
    return this.matchService.findAll();
  }

  @Get('/week-matches')
  findByWeek() {
    return this.matchService.findByWeek();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.matchService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: Partial<SoccerMatch>) {
    return this.matchService.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.matchService.delete(id);
  }
}
