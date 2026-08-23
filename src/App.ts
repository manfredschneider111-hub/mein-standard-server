import express, { Application } from "express";
import { Container } from "./config/Container";

export class App {

    public readonly app: Application;

    private readonly container: Container;

    constructor() {

        this.app = express();

        this.container = new Container();

        this.configureMiddleware();
        this.configureRoutes();
    }

    private configureMiddleware(): void {

        this.app.use(
            express.json()
        );
    }

    private configureRoutes(): void {

        this.app.use(
            "/users",
            this.container.userRoutes.router
        );
    }
}