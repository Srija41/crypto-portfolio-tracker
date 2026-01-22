import { api } from "../services/api";

export default function AssetList({ assets, refresh }) {
  const deleteAsset = async (id) => {
    await api.delete(`/assets/${id}`);
    refresh();
  };

  return (
    <div style={{ marginTop: 30 }}>
      <h3>Your Assets</h3>

      {assets.map((asset) => {
        const invested = asset.quantity * asset.buyPrice;
        const current = asset.quantity * asset.currentPrice;
        const pl = current - invested;

        return (
          <div
            key={asset._id}
            style={{
              border: "1px solid #ccc",
              padding: 10,
              marginBottom: 10,
            }}
          >
            <strong>{asset.coinName}</strong> ({asset.symbol})
            <br />
            Quantity: {asset.quantity}
            <br />
            Buy Price: ${asset.buyPrice}
            <br />
            Current Price: ${asset.currentPrice}
            <br />
            <span
              style={{
                color: pl >= 0 ? "green" : "red",
                fontWeight: "bold",
              }}
            >
              P/L: ${pl.toFixed(2)}
            </span>
            <br /><br />
            <button onClick={() => deleteAsset(asset._id)}>
              Delete
            </button>
          </div>
        );
      })}
    </div>
  );
}
