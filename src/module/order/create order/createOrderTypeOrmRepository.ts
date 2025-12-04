import AppDataSource from '../../../config/db.config';
import { Order } from '../Order';
import { CreateOrderRepository } from './createOrderrepository';


export class CreateOrderTypeOrmRepository implements CreateOrderRepository {
    private readonly repository = AppDataSource.getRepository<Order>(Order);

    async save(order: Order): Promise<void> {
        await this.repository.save(order);
    }
}
