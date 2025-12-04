import { Order } from '../Order';
import { CreateOrderRepository } from './createOrderrepository';

interface ExecuteDTO {
    productIds: number[];
    totalPrice: number;
}

export class CreateOrderUseCase {
    constructor(private readonly orderRepository: CreateOrderRepository) {}

    async execute({ productIds, totalPrice }: ExecuteDTO): Promise<void> {
        const order = new Order({ productIds, totalPrice });

        try {
            await this.orderRepository.save(order);
        } catch (error) {
            
            console.error('CreateOrderUseCase error:', error);
            throw new Error('Erreur lors de la création de la commande');
        }
    }
}
