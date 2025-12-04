module.exports = {
  preset: 'ts-jest',          // Utilise ts-jest pour compiler TypeScript
  testEnvironment: 'node',    // Environnement Node pour Jest
  roots: ['<rootDir>/src', '<rootDir>/tests'], // Où chercher les fichiers tests
  testTimeout: 60000,         // Timeout de 60s si tu fais des tests asynchrones
  transform: {
    '^.+\\.ts$': 'ts-jest',   // Transforme les fichiers .ts avec ts-jest
  },
  moduleFileExtensions: ['ts', 'js', 'json', 'node'], // Extensions reconnues
  // Optionnel : ignorer node_modules
  // transformIgnorePatterns: ['/node_modules/'],
};
