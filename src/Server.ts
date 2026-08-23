import { App } from "./App";

export class Server {
    private readonly port: number;
    private readonly app: App;

    constructor(port: number = 3000) {
        this.port = port;
        this.app = new App();
    }

    public start(): void {
        this.app.app.listen(this.port, () => {
            console.log(`Server läuft auf Port ${this.port}`);
            console.log('Ausgabe');
        });
    }
}