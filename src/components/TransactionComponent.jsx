import React from "react";

function TransactionComponent(props) {
  const array = [...props.transactions];
  console.log(
    "descs",
    array.map((item) => item.type)
  );

  return (
    <div className="w-full">
      <h1 className="font-bold text-lg mt-5 text-center">Transactions</h1>

      {props?.transactions.length
        ? props.transactions.map((payload) => (
            <div
              key={props.id}
              className="border border-gray-300 mt-2 rounded-md"
            >
              <div  className={`flex  px-2 py-1 justify-between gap-5 ${
                payload.type === "EXPENSE"
                  ? "border-r-4 border-red-600"
                  : "border-r-green-600 border-r-4"
              }`}>
                <h1>{payload.desc}</h1>
                <h1>{payload.amount}</h1>
              </div>
            </div>
          ))
        : ""}
    </div>
  );
}

export default TransactionComponent;
