import {Entity, PrimaryGeneratedColumn, Column} from "typeorm"

export enum OrderStatus {
    CREATED = 0,
    ASSEMBLED_BY_THE_SELLER = 1,
    DELIVERED_TO_PICKUP_POINT = 2,
    RECEIVED_BY_CUSTOMER = 3,
}

@Entity('Order')
export class Order {
    @PrimaryGeneratedColumn()
    id!: number
    @Column({ type: 'integer' })
    productId!: number
    @Column({ type: 'integer' })
    orderCount!: number
    @Column({ type: 'simple-enum', enum: OrderStatus, default: OrderStatus.CREATED })
    status!: OrderStatus
}
