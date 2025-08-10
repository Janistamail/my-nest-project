import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './review.entity';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private readonly reviewRepository: Repository<Review>,
  ) {}
  async findByAuthor(author: string) {
    return await this.reviewRepository.find({
      where: {
        book: {
          author,
        },
      },
      relations: ['book', 'user'],
      select: {
        comment: true,
      },
    });
  }

  async findByAuthor2(author: string) {
    return await this.reviewRepository
      .createQueryBuilder('review')
      .leftJoinAndSelect('review.book', 'book')
      .where('book.author = :author', { author })
      .select(['reivew.comment', 'book.id', 'book.title'])
      .getMany();
  }
}
