import { User } from "../models/User";

export class UserRepository {

    private users: User[] = [
        {
            id: 1,
            name: "Manfred",
            email: "manfred@example.de"
        },
        {
            id: 2,
            name: "Anna",
            email: "anna@example.de"
        }
    ];

    public findAll(): User[] {
        return this.users;
    }

    public findById(id: number): User | undefined {
        return this.users.find(
            user => user.id === id
        );
    }

    public create(user: User): User {

        this.users.push(user);

        return user;
    }

    public update(
        id: number,
        name: string,
        email: string
    ): User | undefined {

        const user = this.findById(id);

        if (!user) {
            return undefined;
        }

        user.name = name;
        user.email = email;

        return user;
    }

    public delete(id: number): boolean {

        const index = this.users.findIndex(
            user => user.id === id
        );

        if (index === -1) {
            return false;
        }

        this.users.splice(index, 1);

        return true;
    }

    public getNextId(): number {

        if (this.users.length === 0) {
            return 1;
        }

        const maxId = Math.max(
            ...this.users.map(user => user.id)
        );

        return maxId + 1;
    }
}