import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { OneToMany } from "typeorm";
import { Book } from "./book.entity";

@Entity('libraries')
export class Library {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    name: string

    @Column({type: 'text', nullable: true})
    address: string | null

    @Column()
    description: string

    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date

    @OneToMany(() => Book, (book) => book.library)
    books: Book[]
}