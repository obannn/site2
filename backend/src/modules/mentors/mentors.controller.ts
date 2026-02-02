import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

import { MentorsService } from './mentors.service';
import { MentorFiltersDto } from './dto/mentor-filters.dto';

/**
 * Mentors Controller
 * 
 * Публичные эндпоинты для работы с менторами
 */
@ApiTags('mentors')
@Controller('mentors')
export class MentorsController {
  constructor(private readonly mentorsService: MentorsService) {}

  @Get()
  @ApiOperation({ summary: 'Получение списка менторов с фильтрацией' })
  async findAll(@Query() filters: MentorFiltersDto) {
    return this.mentorsService.findAll(filters);
  }

  @Get('featured')
  @ApiOperation({ summary: 'Получение featured менторов' })
  async findFeatured(@Query('limit') limit?: number) {
    return this.mentorsService.findFeatured(limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получение ментора по ID' })
  async findOne(@Param('id') id: string) {
    return this.mentorsService.findOne(id);
  }
}
