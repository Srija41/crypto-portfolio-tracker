import React, { useEffect, useState } from "react";
import { api } from "../services/api";
import { logout } from "../utils/auth";
import AssetForm from "../components/AssetForm";
import AssetList from "../components/AssetList";
import { getCurrentPrice } from "../services/price";

// const [editAsset, setEditAsset] = useState(null);

export default function Dashboard() {
  const [assets, setAssets] = useState([]);
  const [prices, setPrices] = useState({});
  const [user, setUser] = useState(null);
  const [editAsset, setEditAsset] = useState(null);

  const loadData = async () => {
    try {
      const [assetsRes, userRes] = await Promise.all([
        api.get("/assets"),
        api.get("/user/profile"),
      ]);

      setAssets(assetsRes.data);
      setUser(userRes.data);

      const priceMap = {};
      for (let asset of assetsRes.data) {
        priceMap[asset.symbol] = await getCurrentPrice(asset.symbol);
      }
      setPrices(priceMap);
    } catch (err) {
      console.error("Dashboard load error:", err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const totalInvested = assets.reduce(
    (sum, a) => sum + a.quantity * a.buyPrice,
    0
  );

  const totalCurrent = assets.reduce(
    (sum, a) => sum + a.quantity * (prices[a.symbol] || 0),
    0
  );

  const totalPL = totalCurrent - totalInvested;

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        padding: 40,
        maxWidth: 1000,
        margin: "auto",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          background: "#0f172a",
          color: "white",
          padding: "16px 24px",
          borderRadius: 8,
        }}
      >
        <h2 style={{ margin: 0 }}>
          📊 Welcome{user ? `, ${user.name}` : ""}
        </h2>
      </div>

      {/* SUMMARY */}
      <div
        style={{
          background: "#f0f4ff",
          padding: 20,
          borderRadius: 8,
          marginTop: 20,
        }}
      >
        <h3>Portfolio Summary</h3>
        <p>Invested: ${totalInvested.toFixed(2)}</p>
        <p>Current: ${totalCurrent.toFixed(2)}</p>
        <p
          style={{
            color: totalPL >= 0 ? "green" : "red",
            fontWeight: "bold",
          }}
        >
          Profit / Loss: ${totalPL.toFixed(2)}
        </p>
      </div>

      {/* ASSET FORM */}
      <AssetForm
        refresh={loadData}
        editAsset={editAsset}
        clearEdit={() => setEditAsset(null)}
      />

      {/* ASSET LIST */}
      <AssetList
        assets={assets.map((a) => ({
          ...a,
          currentPrice: prices[a.symbol] || 0,
        }))}
        refresh={loadData}
        onEdit={(asset) => setEditAsset(asset)}
      />

      {/* LOGOUT */}
      <div
        style={{
          marginTop: "auto",
          display: "flex",
          justifyContent: "center",
          paddingTop: 30,
        }}
      >
        <button
          onClick={logout}
          style={{
            background: "#ef4444",
            color: "white",
            border: "none",
            padding: "12px 28px",
            borderRadius: 10,
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: 16,
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
