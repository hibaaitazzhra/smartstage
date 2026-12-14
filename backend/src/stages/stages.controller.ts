import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { StagesService } from './stages.service';
import { CreateStageDto } from './dto/create-stage.dto';
import { UpdateStageDto } from './dto/update-stage.dto';

@Controller('stages')
export class StagesController {
  constructor(private readonly stagesService: StagesService) {}

  @Get()
  findAll() { return this.stagesService.findAll(); }

  // Déclarée avant ':id' par lisibilité (segments différents, pas de conflit)
  @Get('ville/:ville')
  findByVille(@Param('ville') ville: string) { return this.stagesService.findByVille(ville); }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) { return this.stagesService.findOne(id); }

  @Post()
  create(@Body() dto: CreateStageDto) { return this.stagesService.create(dto); }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateStageDto) {
    return this.stagesService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) { return this.stagesService.remove(id); }
}
