export default function WithdrawPage() {
  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold">
        Withdraw Money
      </h1>

      <div className="mt-6 bg-white shadow p-6 rounded-lg">

        <label className="block mb-2">
          Amount
        </label>

        <input
          type="number"
          placeholder="Enter amount"
          className="border p-3 w-full rounded"
        />


        <label className="block mt-4 mb-2">
          Payment Method
        </label>

        <select className="border p-3 w-full rounded">

          <option>
            bKash
          </option>

          <option>
            Nagad
          </option>

          <option>
            Bank
          </option>

        </select>


        <label className="block mt-4 mb-2">
          Account Number
        </label>

        <input
          type="text"
          placeholder="Enter account number"
          className="border p-3 w-full rounded"
        />


        <button
          className="mt-6 bg-red-600 text-white px-6 py-3 rounded"
        >
          Submit Withdraw Request
        </button>

      </div>

    </div>
  );
}