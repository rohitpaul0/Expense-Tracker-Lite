import { useState } from "react";
import OverViewComponent from "./components/OverViewComponent";
import TransactionComponent from "./components/TransactionComponent";

function App() {
    const [transactions,setTransaction]= useState([])

    const addTransaction=(payload)=>{
      const transactionArray=[...transactions]
      transactionArray.push(payload)
      setTransaction(transactionArray)
    }

  return (
    <>
      <continer className="flex items-center flex-col mt-5 w-[360px] mx-auto">
        <h1 className="text-3xl font-bold ">Expence Tracker</h1>
        <OverViewComponent addTransaction={addTransaction}/>
        <TransactionComponent transactions={transactions} />
      </continer>
    </>
  );
}

export default App;
