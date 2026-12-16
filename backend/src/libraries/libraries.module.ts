import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { Book } from "./entities/book.entity";
import { Library } from "./entities/library.entity";
import { LibrariesService } from './libraries.service';
import { LibrariesController } from './libraries.controller';
import { FilesModule } from "../files/files.module";

@Module({
    imports: [
        TypeOrmModule.forFeature([Book, Library]),
        FilesModule
    ],
    controllers: [LibrariesController],
    providers: [LibrariesService],
    exports: [LibrariesService],
})

export class LibraryModule {}