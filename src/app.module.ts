import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { BookModule } from './books/booksmodules';

@Module({
  imports: [ProductsModule, BookModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
