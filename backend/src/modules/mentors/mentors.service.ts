import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { MentorFiltersDto } from './dto/mentor-filters.dto';

/**
 * Mentors Service
 * 
 * Бизнес-логика для работы с менторами
 */
@Injectable()
export class MentorsService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Получение списка менторов с фильтрацией и пагинацией
   */
  async findAll(filters: MentorFiltersDto) {
    const {
      search,
      categoryIds,
      skillIds,
      minPrice,
      maxPrice,
      minRating,
      sortBy = 'rating_desc',
      page = 1,
      perPage = 12,
    } = filters;

    // Формируем условия фильтрации
    const where: Record<string, unknown> = {
      isActive: true,
    };

    if (search) {
      where.OR = [
        { user: { firstName: { contains: search, mode: 'insensitive' } } },
        { user: { lastName: { contains: search, mode: 'insensitive' } } },
        { title: { contains: search, mode: 'insensitive' } },
        { company: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (categoryIds?.length) {
      where.categories = {
        some: { categoryId: { in: categoryIds } },
      };
    }

    if (skillIds?.length) {
      where.skills = {
        some: { skillId: { in: skillIds } },
      };
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      where.hourlyRate = {};
      if (minPrice !== undefined) where.hourlyRate.gte = minPrice;
      if (maxPrice !== undefined) where.hourlyRate.lte = maxPrice;
    }

    if (minRating !== undefined) {
      where.rating = { gte: minRating };
    }

    // Определяем сортировку
    const orderBy = this.getOrderBy(sortBy);

    // Выполняем запрос
    const [mentors, total] = await Promise.all([
      this.prisma.mentor.findMany({
        where,
        orderBy,
        skip: (page - 1) * perPage,
        take: perPage,
        include: {
          user: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              avatar: true,
            },
          },
          skills: {
            include: {
              skill: true,
            },
          },
          categories: {
            include: {
              category: true,
            },
          },
        },
      }),
      this.prisma.mentor.count({ where }),
    ]);

    // Форматируем ответ
    return {
      data: mentors.map(this.formatMentor),
      meta: {
        total,
        page,
        perPage,
        totalPages: Math.ceil(total / perPage),
      },
    };
  }

  /**
   * Получение одного ментора по ID
   */
  async findOne(id: string) {
    const mentor = await this.prisma.mentor.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
            createdAt: true,
          },
        },
        skills: {
          include: {
            skill: {
              include: {
                category: true,
              },
            },
          },
        },
        categories: {
          include: {
            category: true,
          },
        },
        availability: true,
        reviews: {
          take: 10,
          orderBy: { createdAt: 'desc' },
          include: {
            student: {
              select: {
                firstName: true,
                lastName: true,
                avatar: true,
              },
            },
          },
        },
      },
    });

    if (!mentor) {
      throw new NotFoundException('Mentor not found');
    }

    return this.formatMentor(mentor);
  }

  /**
   * Получение featured менторов
   */
  async findFeatured(limit = 4) {
    const mentors = await this.prisma.mentor.findMany({
      where: {
        isActive: true,
        isFeatured: true,
      },
      take: limit,
      orderBy: { rating: 'desc' },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
        skills: {
          take: 3,
          include: {
            skill: true,
          },
        },
      },
    });

    return mentors.map(this.formatMentor);
  }

  /**
   * Определение сортировки
   */
  private getOrderBy(sortBy: string) {
    switch (sortBy) {
      case 'rating_desc':
        return { rating: 'desc' as const };
      case 'rating_asc':
        return { rating: 'asc' as const };
      case 'price_asc':
        return { hourlyRate: 'asc' as const };
      case 'price_desc':
        return { hourlyRate: 'desc' as const };
      case 'reviews_desc':
        return { reviewsCount: 'desc' as const };
      case 'lessons_desc':
        return { lessonsCount: 'desc' as const };
      default:
        return { rating: 'desc' as const };
    }
  }

  /**
   * Форматирование данных ментора
   */
  private formatMentor(mentor: Record<string, unknown>) {
    const user = mentor.user as { firstName: string; lastName: string; avatar?: string };
    return {
      ...mentor,
      name: `${user.firstName} ${user.lastName}`,
      initials: `${user.firstName[0]}${user.lastName[0]}`,
      skills: (mentor.skills as { skill: { name: string } }[] | undefined)?.map(
        (ms) => ms.skill.name,
      ),
      categories: (mentor.categories as { category: { name: string } }[] | undefined)?.map(
        (mc) => mc.category.name,
      ),
    };
  }
}
