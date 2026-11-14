import "dotenv/config";

class Config {
  public readonly databaseHost: string;
  public readonly databasePort: number;
  public readonly databaseName: string;
  public readonly databaseUser: string;
  public readonly databasePassword: string;
  public readonly jwt_secret: string;

  constructor() {
    this.databaseHost = this.getString("DB_HOST");
    this.databasePort = this.getNumber("DB_PORT");
    this.databaseName = this.getString("DB_NAME");
    this.databaseUser = this.getString("DB_USER");
    this.databasePassword = this.getString("DB_PASSWORD");
    const useTestDatabase = process.env.NODE_ENV === "test";

    this.databaseHost = this.getString(
      useTestDatabase ? "TEST_DB_HOST" : "DB_HOST"
    );

    this.databasePort = this.getNumber(
      useTestDatabase ? "TEST_DB_PORT" : "DB_PORT"
    );

    this.databaseName = this.getString(
      useTestDatabase ? "TEST_DB_NAME" : "DB_NAME"
    );

    this.databaseUser = this.getString(
      useTestDatabase ? "TEST_DB_USER" : "DB_USER"
    );

    this.databasePassword = this.getString(
      useTestDatabase ? "TEST_DB_PASSWORD" : "DB_PASSWORD"
    );
    this.jwt_secret = this.getString("JWT_SECRET");
  }
  private getString(name: string): string {
    const value = process.env[name];

    if (!value) {
      throw new Error(`Umgebungsvariable ${name} fehlt`);
    }

    return value;
  }

  private getNumber(name: string): number {
    const value = this.getString(name);

    const numberValue = Number(value);

    if (!Number.isInteger(numberValue)) {
      throw new Error(`Umgebungsvariable ${name} muss eine Zahl sein`);
    }

    return numberValue;
  }
}

export const config = new Config();
