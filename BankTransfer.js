import Transaction from './Transaction.js';

export default class BankTransfer extends Transaction {
    #bankName;

    constructor(amount, description, isCompleted, bankName) {
        super(amount, description, isCompleted);
        this.bankName = bankName;
    }

    get bankName() {
        return this.#bankName;
    }
    set bankName(value) {
        if (typeof value !== 'string' || value.trim() === '') throw new Error("Название банка должно быть непустой строкой");
        this.#bankName = value;
    }

    show() {
        console.log(`Банковский перевод: "${this.description}", Сумма: ${this.amount}₽, Банк: ${this.#bankName}, Выполнен: ${this.isCompleted ? 'Да' : 'Нет'}`);
    }

    delete() {
        super.delete();
        this.#bankName = null;
        Object.defineProperty(this, 'bankName', { get: () => { throw new Error("Экземпляр удален"); }, set: () => {} });
    }

    copy() {
        return this;
    }

    static clone(instance) {
        return new BankTransfer(instance.amount, instance.description, instance.isCompleted, instance.bankName);
    }
}
