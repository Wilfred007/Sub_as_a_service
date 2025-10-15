const CreatePlanForm: React.FC = () => {
  const { createPlan, loading, error, txHash } = useAdmin();

  const [planName, setPlanName] = useState("");
  const [ethPrice, setEthPrice] = useState("");
  const [usdtPrice, setUsdtPrice] = useState("");
  const [duration, setDuration] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!planName || !ethPrice || !usdtPrice || !duration) return;

    try {
      await createPlan(planName, ethPrice, usdtPrice, parseInt(duration));
      alert("Plan created successfully!");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded w-96 space-y-4">
      <h2 className="text-xl font-bold">Create Subscription Plan</h2>

      <input
        type="text"
        placeholder="Plan Name (e.g. Premium)"
        value={planName}
        onChange={(e) => setPlanName(e.target.value)}
        className="border p-2 w-full"
      />

      <input
        type="text"
        placeholder="ETH Price (e.g. 0.01)"
        value={ethPrice}
        onChange={(e) => setEthPrice(e.target.value)}
        className="border p-2 w-full"
      />

      <input
        type="text"
        placeholder="USDT Price (e.g. 10)"
        value={usdtPrice}
        onChange={(e) => setUsdtPrice(e.target.value)}
        className="border p-2 w-full"
      />

      <input
        type="text"
        placeholder="Duration in seconds (e.g. 2592000 for 30 days)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
        className="border p-2 w-full"
      />

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        {loading ? "Creating..." : "Create Plan"}
      </button>

      {error && <p className="text-red-500">{error}</p>}
      {txHash && (
        <a
          href={`https://sepolia.etherscan.io/tx/${txHash}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-600 underline"
        >
          View Transaction
        </a>
      )}
    </form>
  );
};
