import {Entity, PrimaryGeneratedColumn, Column} from "typeorm"

@Entity('Product')
export class Product {
    @PrimaryGeneratedColumn()
    id!: number
    @Column({ type: 'text' })
    name!: string
    @Column({ type: 'integer' })
    price!: number
    @Column({ type: 'integer' })
    stock!: number
}
