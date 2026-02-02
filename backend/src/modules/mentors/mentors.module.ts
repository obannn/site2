import { Module } from '@nestjs/common';
import { MentorsService } from './mentors.service';
import { MentorsController } from './mentors.controller';

/**
 * Mentors Module
 * 
 * Модуль для управления профилями менторов
 * Включает CRUD операции, фильтрацию и поиск
 */
@Module({
  controllers: [MentorsController],
  providers: [MentorsService],
  exports: [MentorsService],
})
export class MentorsModule {}
