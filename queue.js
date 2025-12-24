class Queue {
    constructor() {
        this.items = [];
    }

    push(item) {
        this.items.push(item);
    }

    pop() {
        if (this.empty()) {
            throw new Error("Queue is empty");
        }
        return this.items.shift();
    }

    front() {
        if (this.empty()) {
            throw new Error("Queue is empty");
        }
        return this.items[0];
    }

    empty() {
        return this.items.length === 0;
    }

    size() {
        return this.items.length;
    }

    clear() {
        this.items = [];
    }
}