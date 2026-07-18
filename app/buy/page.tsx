export default function BuyGoldPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow">

        <h1 className="text-4xl font-bold text-yellow-600 text-center">
          Buy Gold
        </h1>

        <p className="text-center text-gray-600 mt-3">
          Purchase digital gold securely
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
            Payment Amount
          </label>

          <input
            type="number"
            placeholder="Enter amount"
            className="w-full border p-3 rounded-lg"
          />

        </div>


        <button className="mt-6 w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg">
          Buy Gold Now
        </button>


      </div>

    </main>
  );
}