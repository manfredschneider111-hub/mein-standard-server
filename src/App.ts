import express, { Express } from "express";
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

        this.app.use(express.json());
    }

    private initializeRoutes(): void {

        this.app.use(
            "/users",
            this.container.userRoutes.router
        );
    }

    private initializeErrorHandling(): void {

        this.app.use(ErrorMiddleware.handle);
    }
}