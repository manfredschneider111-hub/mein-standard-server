import express, { Express } from "express";
import cors from "cors";
import { Container } from "./config/Container";
import { ErrorMiddleware } from "./middleware/ErrorMiddleware";

export class App {
  public readonly app: Express;

  private readonly container: Container;

  constructor() {
    this.app = express();

    this.container = new Container();

    this.initializeMiddleware();
    this.initializeRoutes();
    this.initializeErrorHandling();
  }

  private initializeMiddleware(): void {
    this.app.use(cors());
    this.app.use(express.json());
  }
  private initializeRoutes(): void {
    this.app.use("/users", this.container.userRoutes.router);

    this.app.use("/login", this.container.authRoutes.router);
  }

  private initializeErrorHandling(): void {
    this.app.use(ErrorMiddleware.handle);
  }
}
