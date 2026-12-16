import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, ILike, MoreThan, Repository } from 'typeorm';

import { Book } from './entities/book.entity';
import { Library } from './entities/library.entity';
import { CreateLibraryDto } from './dto/create.library.dto';
import { CreateBookDto } from './dto/create.book.dto';
import { SearchBookDto } from './dto/search.book.dto';

import { FilesService } from '../files/files.service';

@Injectable()
export class LibrariesService {
    private readonly logger = new Logger(LibrariesService.name);
    constructor(
        @InjectRepository(Book) private bookRepository: Repository<Book>,

        @InjectRepository(Library) private libraryRepository: Repository<Library>,

        private filesService: FilesService
    ) {}

    public createLibrary(data: CreateLibraryDto): Promise<Library> {
        const library = this.libraryRepository.create(data);
        return this.libraryRepository.save(library);
    }

    public async createBook(
        data: CreateBookDto,
        file?: Express.Multer.File
    ): Promise<Book> {     
        const library = await this.libraryRepository.findOneBy({
            id: data.libraryId
        });
        if (!library) {
            throw new NotFoundException('Библиотека не найдена')
        }
        
        const coverImage = file ? await this.filesService.saveCover(file) : null;
        
        try {
            const book = this.bookRepository.create({
            ...data,
            coverImage,
            availableCopies: data.totalCopies,
            isAvailable: true
            });
            return await this.bookRepository.save(book);
        } catch (e) {
            try {
                await this.filesService.deleteCover(coverImage);
            } catch (e) {
                this.logger.error('Не удалось удалить обложку');
            }
            throw e;
        }
    }

    public findOneBook(id: number): Promise<Book | null > {
        return this.bookRepository.findOne({
            where: { id },
            relations: {
                library: true
            }

        });
    }

    public getAllBooks(params: SearchBookDto): Promise<Book[]> {
        const findOptions: FindOptionsWhere<Book>= {};

        if (params.title) {
            findOptions.title = ILike(`%${params.title.trim()}%`);
        }

        if (params.author) {
            findOptions.author = ILike(`%${params.author.trim()}%`);
        }

        if (params.library !== undefined) {
            findOptions.libraryId = params.library;
        }

        if (params.availableOnly === 'true') {
            findOptions.isAvailable = true;
            findOptions.availableCopies = MoreThan(0);
        }
        return this.bookRepository.find({
            where: findOptions,
            relations: {
                library: true
            }
        });
    }
}
