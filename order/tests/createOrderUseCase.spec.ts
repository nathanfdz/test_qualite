import { CreateOrderUseCase } from '../create order/createOrderUseCase';
import { CreateOrderRepository } from '../create order/createOrderRepository';
import { Order } from '../Order';

// Mock du repository
class MockCreateOrderRepository implements CreateOrderRepository {
    save = jest.fn(async (order: Order) => {
        // ici, on ne fait rien, juste mock
    });
}

describe('CreateOrderUseCase', () => {
    let createOrderUseCase: CreateOrderUseCase;
    let orderRepository: MockCreateOrderRepository;

    beforeEach(() => {
        orderRepository = new MockCreateOrderRepository();
        createOrderUseCase = new CreateOrderUseCase(orderRepository);
    });

    it('should throw an error if more than 5 products are provided', async () => {
        const productIds = [1, 2, 3, 4, 5, 6]; // 6 produits
        const totalPrice = 100;

        // On peut ajouter une logique dans le UseCase pour limiter à 5 produits
        await expect(createOrderUseCase.execute({ productIds, totalPrice }))
            .rejects
            .toThrow('Impossible de créer une commande avec plus de 5 produits');
    });

    it('should call repository.save with a valid order', async () => {
        const productIds = [1, 2, 3];
        const totalPrice = 50;

        await createOrderUseCase.execute({ productIds, totalPrice });

        expect(orderRepository.save).toHaveBeenCalledTimes(1);
        const savedOrder = orderRepository.save.mock.calls[0][0];
        expect(savedOrder.productIds).toEqual(productIds);
        expect(savedOrder.totalPrice).toBe(totalPrice);
    });
});
