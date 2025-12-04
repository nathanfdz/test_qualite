    export default class CreateOrderUseCase {

        async execute({p, q}): Promise<void> {
            if (q > 0) {
                if (q < 5) {
                    if (p.stock > 0) {
                        new order(p, q);

                        // enregistre la commande en BDD
                    }
                }
            }
        }

    }

export default class CreateOrderUseCase {

    async execute({ product, quantity }: { product: any; quantity: number }): Promise<void> {
        // Vérifie que la quantité demandée est valide
        const isQuantityPositive = quantity > 0;
        const isQuantityWithinLimit = quantity < 5;
        if (!isQuantityPositive || !isQuantityWithinLimit) return;

        // Vérifie que le produit est en stock
        const isProductInStock = product.stock > 0;
        if (!isProductInStock) return;

        // Crée la commande
        const newOrder = new order(product, quantity);

        // TODO : enregistre la commande en BDD
        // await orderRepository.save(newOrder);
    }

}
