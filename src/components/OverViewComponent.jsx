import React, { useState } from "react";

function TransactionView(props) {
  const [amount, setAmount] = useState();
  const [desc, setDesc] = useState();
  const [type, setType] = useState("EXPENSE");

   const displayAmount = () => {
  if (!amount || isNaN(Number(amount))) {
    alert("Please enter a valid amount.");
    return;
  }

  if (!desc || desc.trim() === "") {
    alert("Please enter a description.");
    return;
  }

  props.addtransaction({
    amount: Number(amount),
    desc,
    type,
    id: Date.now(),
  });

  // Reset the form after adding
  setAmount("");
  setDesc("");
  setType("EXPENSE");

  // Close the input form
  props.setTxtButton();
};


  return (
    <div className="flex flex-col py-3 border border-gray-300 items-center justify-between gap-2 mt-5 px-5">
      <div className="border border-gray-300 w-full">
        <input
          type="text"
          placeholder="Amount"
          value={amount}
          className="pl-2 w-full"
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>
      <div className="border border-gray-300 w-full">
        <input
          type="text"
          placeholder="Description"
          value={desc}
          className="pl-2 w-full"
          onChange={(e) => setDesc(e.target.value)}
        />
      </div>
      <div className="w-full">
        <input 
        type="radio" 
        name="type" 
        value="EXPENSE" 
        id="expense"
        checked={type==="EXPENSE"}
        onChange={(e)=>setType(e.target.value)}
        />
        <label htmlFor="expense">Expense</label>
        <input
          type="radio"
          name="type"
          id="income"
          value="INCOME"
          className="ml-6"
          checked={type==="INCOME"}
          onChange={(e)=>setType(e.target.value)}
        />
        <label htmlFor="income">Income</label>
      </div>
      <button 
      className="bg-green-500 hover:bg-green-400  rounded-md px-6 py-1 w-full"
      onClick={displayAmount}
      >
        Add Transaction{" "}
      </button>
    </div>
  );
}

function OverViewComponent(props) {
  const [isaddTxtButton, setTxtButton] = React.useState(false);

  return (
    <div className="mt-6 w-full">
      <div className="flex items-center  justify-between  ">
        <h1 className="font-semibold text-lg">Balance: $5000</h1>
        <button
          onClick={() => setTxtButton(!isaddTxtButton)}
          className="px-3 py-1 rounded-md bg-blue-600 hover:bg-blue-800 text-white"
        >
          {isaddTxtButton ? "Cancel" : "Add"}
        </button>
      </div>
      {isaddTxtButton && <TransactionView setTxtButton={setTxtButton} addtransaction={props.addTransaction} />}

      <div className="flex w-full gap-4 justify-between mt-3">
          <div className="border border-gray-400 w-full px-3 py-1">
            <h1 className="font-semibold">Expense</h1>
            <h1 className="font-bold text-base text-red-600">$10000</h1>
          </div>
          <div className="border border-gray-400 w-full px-3 py-1" > 
            <h1 className="font-semibold">Income</h1>
            <h1 className="font-bold font-base text-green-600">$10000</h1>
          </div>
      </div>



    </div>
  );
}

export default OverViewComponent;
