export default function WithdrawPage() {

  return (

    <div className="min-h-screen bg-gray-100 p-6">


      <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow">


        <h1 className="text-3xl font-bold text-red-600">
          Withdraw Money
        </h1>


        <p className="text-gray-500 mt-2">
          Withdraw money from your wallet
        </p>



        <label className="font-semibold block mt-6">
          Amount (৳)
        </label>


        <input
          type="number"
          placeholder="Enter withdraw amount"
          className="w-full border p-3 rounded-lg mt-2"
        />



        <label className="font-semibold block mt-5">
          Withdraw Method
        </label>


        <select className="w-full border p-3 rounded-lg mt-2">


          <option>
            Select Method
          </option>


          <option>
            bKash
          </option>


          <option>
            Nagad
          </option>


          <option>
            Bank Account
          </option>


        </select>




        <label className="font-semibold block mt-5">
          Account Number
        </label>


        <input
          type="text"
          placeholder="Enter account number"
          className="w-full border p-3 rounded-lg mt-2"
        />



        <button className="
          w-full
          bg-red-600
          text-white
          py-3
          rounded-lg
          mt-6
          font-bold
        ">

          Submit Withdraw Request

        </button>



      </div>


    </div>

  );

}