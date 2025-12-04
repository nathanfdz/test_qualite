import AppDataSource from '../../src/config/db.config';
import { Order } from '../Order';
import { CreateOrderRepository } from './createOrderRepository';

export class CreateOrderTypeOrmRepository implements CreateOrderRepository {
    private readonly repository = AppDataSource.getRepository<Order>(Order);

    async save(order: Order): Promise<void> {
        await this.repository.save(order);
    }
}
