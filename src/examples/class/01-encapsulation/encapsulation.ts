class BankAccount {
  // Private field (hidden from outside)
  #balance: number = 0;
  // public field
  accountHolder: string;

  constructor(accountHolder: string, initialBalance: number) {
    this.accountHolder = accountHolder;
    this.#balance = initialBalance;
  }

  // Public methods to interact with private data
  deposit(amount: number) {
    if (amount > 0) {
      this.#balance += amount;
      console.log(`Deposited $${amount}. New balance: $${this.#balance}`);
    }
  }

  withdraw(amount: number) {
    if (amount > 0 && amount <= this.#balance) {
      this.#balance -= amount;
      console.log(`Withdrew $${amount}. New balance: $${this.#balance}`);
    } else {
      console.log("Insufficient funds or invalid amount!");
    }
  }

  getBalance() {
    return this.#balance;
  }
}

// Usage
const myAccount = new BankAccount("Alice", 1000);
myAccount.deposit(500); // Works
// myAccount.#balance = 10000;  // ERROR! Cannot access private field
console.log(myAccount.getBalance()); // Only through public method
