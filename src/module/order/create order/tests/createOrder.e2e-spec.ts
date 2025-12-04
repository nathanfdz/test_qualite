import { afterAll, afterEach, beforeAll, describe, expect, jest, test } from '@jest/globals';
import { PostgreSqlContainer } from '@testcontainers/postgresql';
import { Express } from 'express';
import request from 'supertest';

import { createTestApp } from '../../../../../tests/create-test-app';
import { stopTestApp } from '../../../../../tests/stop-test-app';
import AppDataSource from '../../../../config/db.config';
import { Order, OrderStatus } from '../../Order';

describe('US-2 : Créer une commande - E2E', () => {
    let app: Express;
    let postgresContainer: PostgreSqlContainer;


    // Helpers internes
    const clearOrders = async () => {
        await AppDataSource.getRepository(Order).clear();
    };

    const createOrder = async (body: any) => {
        return request(app)
            .post('/api/order')
            .set('Content-Type', 'application/json')
            .send(body);
    };


    // Setup global
    beforeAll(async () => {
        jest.setTimeout(60000);
        const setup = await createTestApp();
        app = setup.app;
        postgresContainer = setup.postgresContainer;
    });

    afterEach(async () => {
        await clearOrders();
    });

    afterAll(async () => {
        await stopTestApp(postgresContainer);
    });

 
    // Tests
    test('Scénario 1 : création réussie', async () => {
     
        await clearOrders();


        const response = await createOrder({
            productIds: [1, 2],
            totalPrice: 120
        });


        expect(response.status).toBe(201);

        const orders = await AppDataSource.getRepository(Order).find();
        expect(orders).toHaveLength(1);

        const order = orders[0];
        expect(order.productIds).toEqual([1, 2]);
        expect(order.totalPrice).toBe(120);
        expect(order.status).toBe(OrderStatus.PENDING);
        expect(order.createdAt).toBeInstanceOf(Date);
    });

    test('Scénario 2 : création échouée - trop de produits', async () => {
        const response = await createOrder({
            productIds: [1, 2, 3, 4, 5, 6],
            totalPrice: 200
        });

        expect(response.status).toBe(400);
        expect(response.body.message).toContain('produits');

        const orders = await AppDataSource.getRepository(Order).find();
        expect(orders).toHaveLength(0);
    });

    test('Scénario 3 : création échouée - prix total hors borne', async () => {
        const response = await createOrder({
            productIds: [1],
            totalPrice: 1
        });

        expect(response.status).toBe(400);
        expect(response.body.message).toContain('prix total');

        const orders = await AppDataSource.getRepository(Order).find();
        expect(orders).toHaveLength(0);
    });

    test('Scénario 4 : création échouée - identifiants invalides', async () => {
        const response = await createOrder({
            productIds: [1, 'abc', 3],
            totalPrice: 50
        });

        expect(response.status).toBe(400);
        expect(response.body.message).toContain('identifiants');

        const orders = await AppDataSource.getRepository(Order).find();
        expect(orders).toHaveLength(0);
    });
});
