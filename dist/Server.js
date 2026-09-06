"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Server = void 0;
const App_1 = require("./App");
class Server {
    constructor(port = 3000) {
        this.port = port;
        this.app = new App_1.App();
    }
    start() {
        this.app.app.listen(this.port, () => {
            console.log(`Server läuft auf Port ${this.port}`);
            console.log('Ausgabe');
        });
    }
}
exports.Server = Server;
