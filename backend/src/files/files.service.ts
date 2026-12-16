import { Injectable, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';


import { mkdir, writeFile, unlink } from 'node:fs/promises';
import { resolve, join, basename } from 'node:path';
import { randomUUID } from 'node:crypto';


@Injectable()
export class FilesService {
    private readonly uploadsDir: string;
    private readonly uploadsPrefix: string; 
    constructor(private configService: ConfigService) {
        this.uploadsDir = resolve(
            process.cwd(),
            this.configService.getOrThrow<string>('UPLOADS_DIR')
        );
        this.uploadsPrefix = this.configService.getOrThrow<string>('UPLOADS_PREFIX');
    }

    public async saveCover(file: Express.Multer.File) {
        const extentions: Record<string, string> = {
            'image/jpeg': '.jpeg',
            'image/png': '.png'
        }

        const extension = extentions[file.mimetype];

        if (!extension) {
            throw new BadRequestException('Недопустимый формат изображения');
        }
        const fileName = `${randomUUID()}${extension}`;
        const coverDir = join(this.uploadsDir, 'covers');
        
        await mkdir(coverDir, { recursive: true });
        
        const filePath = join(coverDir, fileName);
        await writeFile(filePath, file.buffer);
        
        return `${this.uploadsPrefix}/covers/${fileName}`;
    }

    public async deleteCover(filePath: string | null): Promise<void> {
        if (filePath === null) {
            return;
        }
        const fileName = basename(filePath);
        if (
            filePath !== `${this.uploadsPrefix}/covers/${fileName}`
            || !/^[a-zA-Z0-9_-]+\.(jpeg|jpg|png)$/.test(fileName)) {
            throw new BadRequestException('Неправильный путь')
        }
        const coverDir = join(this.uploadsDir, 'covers');
        const localPath = join(coverDir, fileName);
        try {
            await unlink(localPath)
        } catch (e) {
            const error = e as NodeJS.ErrnoException;
            if (error.code === 'ENOENT') {
                return;
            }
            throw error; 
        }
    }
}
