import { 
    Controller, Get, Post, Param, Body, UseFilters, 
    NotFoundException, ParseIntPipe, Query, UseInterceptors, 
    UploadedFile, ParseFilePipe, FileTypeValidator 
} from '@nestjs/common';
import { LibrariesService } from './libraries.service';
import { Book } from './entities/book.entity';
import { CreateLibraryDto } from './dto/create.library.dto';
import { Library } from './entities/library.entity';
import { CreateBookDto } from './dto/create.book.dto';
import { HttpExceptionFilter } from '../http.exception.filter';
import { SearchBookDto } from './dto/search.book.dto';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('')
export class LibrariesController {
    constructor(private librariesService: LibrariesService) {}

    @Get('common/books')
    public getAllBooks(@Query() params: SearchBookDto): Promise<Book[]> {
        return this.librariesService.getAllBooks(params);
    }

    @Get('common/books/:id')
    public async findOneBook(@Param('id', ParseIntPipe) id: number): Promise<Book> {
        const book = await this.librariesService.findOneBook(id);
        if (!book) {
            throw new NotFoundException('Книга не найдена');
        }
        return book;
    }

    @Post('admin/libraries')
    public createLibrary(@Body() body: CreateLibraryDto): Promise<Library> {
        return this.librariesService.createLibrary(body);
    }

    @Post('admin/books')
    @UseInterceptors(FileInterceptor('coverImage', {}))
    public async createBook(
        @Body() body: CreateBookDto,
        @UploadedFile(new ParseFilePipe({
            validators: [ 
                new FileTypeValidator({ fileType: /^image\/(jpeg|png)$/})
            ], fileIsRequired: false
        })) file ?: Express.Multer.File 
    ): Promise<Book> {
        return this.librariesService.createBook(body, file);
    }
}
