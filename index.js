import BankTransfer from './BankTransfer.js';

const transfers = [
    new BankTransfer(1500, "Оплата коммунальных услуг", true, "Сбербанк"),
    new BankTransfer(5000, "Перевод другу", false, "Тинькофф")
];

transfers.forEach(transfer => transfer.show());
