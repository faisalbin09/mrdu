let customers = [
  {
    id: 1,
    name: "John",
    balance: 5000,
    transactions: [],
  },
  {
    id: 2,
    name: "Amy",
    balance: 5000,
    transactions: [],
  },
];

function checkBalance(id) {
  const customer = customers.find((customer) => customer.id === id);
  console.log(customer);
}

function deposit(id, amount) {
  customers = customers.map((customer) => {
    if (customer.id === id) {
      return {
        ...customer,
        balance: customer.balance + amount,
        transactions: [
          ...customer.transactions,
          {
            type: "credit",
            amount: amount,
            date: Date.now(),
          },
        ],
      };
    } else {
      return customer;
    }
  });
}

function withDraw(id, amount) {
  customers = customers.map((customer) => {
    if (customer.id === id) {
      if (amount > customer.balance) {
        console.log("Insufficient balance"); 
        return customer;
      }
      const newBalance = customer.balance - amount;

      return {
        ...customer,
        balance: newBalance,
        transactions: [
          ...customer.transactions,
          {
            type: "debit",
            amount: amount,
            date: Date.now(),
          },
        ],
      };
    } 
    return customer;
  });
}

function showTransactions(id) {
  const customer = customers.find((customer) => customer.id === id);

  console.log(`Transaction history of the customer: ${customer.name} and id : ${customer.id}`);

  customer.transactions.forEach((transaction) => {
    console.log(  ` Type: ${transaction.type}, Amount: ${transaction.amount}, Date: ${Date.now()}`);
  });
}


deposit(1, 1500);
checkBalance(1)
deposit(1, 1000);
checkBalance(1)
withDraw(1,10000);
checkBalance(1)
showTransactions(1);