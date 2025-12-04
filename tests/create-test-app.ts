import { PostgreSqlContainer, StartedPostgreSqlContainer } from '@testcontainers/postgresql';
import { DataSource } from 'typeorm';
import AppDataSource from '../src/config/db.config';
import express, { Express } from 'express';

export const createTestApp = async (): Promise<{
    app: Express;
    postgresContainer: StartedPostgreSqlContainer;
    dataSource: DataSource;
}> => {
    // Démarre un container PostgreSQL pour les tests
    const container = await new PostgreSqlContainer('postgres:16')
        .withExposedPorts(5432)
        .start();

    // Redéfinir les variables d'environnement pour le container
    process.env.DB_HOST = container.getHost();
    process.env.DB_PORT = container.getPort().toString();
    process.env.DB_USER = container.getUsername();
    process.env.DB_PW = container.getPassword();
    process.env.DB_NAME = container.getDatabase();

    // Initialise la DataSource
    await AppDataSource.initialize();

    // Crée une instance Express pour les tests
    const app = express();
    app.use(express.json());

    return { app, postgresContainer: container, dataSource: AppDataSource };
};
