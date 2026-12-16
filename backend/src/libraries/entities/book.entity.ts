import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";

import { Library } from "./library.entity";

@Entity('books')
export class Book {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    libraryId: number

    @Column()
    title: string

    @Column()
    author: string

    @Column({type: 'int', nullable: true})
    year: number | null

    @Column({type: 'text',nullable: true})
    description: string | null

    @Column({type: 'varchar', nullable: true})
    coverImage: string | null

    @Column({default: true})
    isAvailable: boolean

    @Column({default: 1})
    totalCopies: number

    @Column({default: 1})
    availableCopies: number

    @ManyToOne(() => Library, (library) => library.books, {
        nullable: false
    })

    @JoinColumn({name: 'libraryId'})
    library: Library
}