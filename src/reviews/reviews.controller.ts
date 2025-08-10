import { BadRequestException, Body, Controller, Post } from '@nestjs/common';
import { ReviewsService } from './reviews.service';

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post('by-author')
  async getReviewsByAuthor(@Body('author') author: string) {
    if (!author) throw new BadRequestException('Author is required'); //400

    return await this.reviewsService.findByAuthor(author);
  }

  @Post('by-author-2')
  async getReviewsByAuthor2(@Body('author') author: string) {
    if (!author) throw new BadRequestException('Author is required'); //400

    return await this.reviewsService.findByAuthor2(author);
  }
}
