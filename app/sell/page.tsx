export default function SellGoldPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow">

        <h1 className="text-4xl font-bold text-red-600 text-center">
          Sell Gold
        </h1>

        <p className="text-center text-gray-600 mt-3">
          Sell your digital gold securely
        </p>


        <div className="mt-6">

          <label className="block text-gray-700 mb-2">
            Gold Amount (Gram)
          </label>

          <input
            type="number"
            placeholder="Enter gram"
            className="w-full border p-3 rounded-lg"
          />

        </div>


        <div className="mt-4">

          <label className="block text-gray-700 mb-2">
            Receive Amount
          </label>

          <input
            type="number"
            placeholder="Enter amount"
            className="w-full border p-3 rounded-lg"
          />

        </div>


        <button className="mt-6 w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg">
          Sell Gold Now
        </button>


      </div>

    </main>
  );
}