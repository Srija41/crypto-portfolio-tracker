import { useState } from "react";
import { api } from "../services/api";

export default function AssetForm({ refresh }) {
  const [coinName, setCoinName] = useState("");
  const [symbol, setSymbol] = useState("");
  const [quantity, setQuantity] = useState("");
  const [buyPrice, setBuyPrice] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await api.post("/assets", {
      coinName,
      symbol,
      quantity: Number(quantity),
      buyPrice: Number(buyPrice),
    });

    setCoinName("");
    setSymbol("");
    setQuantity("");
    setBuyPrice("");
    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add Crypto Asset</h3>

      <input
        placeholder="Coin Name (Bitcoin)"
        value={coinName}
        onChange={(e) => setCoinName(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Symbol (bitcoin)"
        value={symbol}
        onChange={(e) => setSymbol(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Quantity"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Buy Price"
        value={buyPrice}
        onChange={(e) => setBuyPrice(e.target.value)}
      />
      <br /><br />

      <button type="submit">Add Asset</button>
    </form>
  );
}
