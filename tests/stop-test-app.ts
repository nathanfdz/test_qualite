import { StartedPostgreSqlContainer } from '@testcontainers/postgresql';
import AppDataSource from '../src/config/db.config';

export const stopTestApp = async (postgresContainer: StartedPostgreSqlContainer) => {
    // Détruit la DataSource si elle est initialisée
    if (AppDataSource.isInitialized) {
        await AppDataSource.destroy();
    }

    // Stoppe le container PostgreSQL
    await postgresContainer.stop();
};
