export default class Transaction {
    #amount;
    #description;
    #isCompleted;

    constructor(amount, description, isCompleted) {
        this.amount = amount;
        this.description = description;
        this.isCompleted = isCompleted;
    }

    get amount() {
        return this.#amount;
    }
    set amount(value) {
        if (typeof value !== 'number' || value < 0) throw new Error("Сумма должна быть положительным числом");
        this.#amount = value;
    }

    get description() {
        return this.#description;
    }
    set description(value) {
        if (typeof value !== 'string') throw new Error("Описание должно быть строкой");
        this.#description = value;
    }

    get isCompleted() {
        return this.#isCompleted;
    }
    set isCompleted(value) {
        if (typeof value !== 'boolean') throw new Error("Статус должен быть логическим значением");
        this.#isCompleted = value;
    }

    show() {
        console.log(`Транзакция: "${this.#description}", Сумма: ${this.#amount}₽, Выполнена: ${this.#isCompleted ? 'Да' : 'Нет'}`);
    }

    delete() {
        this.#amount = null;
        this.#description = null;
        this.#isCompleted = null;
        Object.defineProperty(this, 'amount', { get: () => { throw new Error("Экземпляр удален"); }, set: () => {} });
        Object.defineProperty(this, 'description', { get: () => { throw new Error("Экземпляр удален"); }, set: () => {} });
        Object.defineProperty(this, 'isCompleted', { get: () => { throw new Error("Экземпляр удален"); }, set: () => {} });
    }

    copy() {
        return this;
    }

    #applyFee() {
        if (!this.#isCompleted) {
            this.#amount += 50;
        }
    }

    static clone(instance) {
        return new Transaction(instance.amount, instance.description, instance.isCompleted);
    }
}
