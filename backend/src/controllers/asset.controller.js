const Asset = require("../models/Asset");

// GET all assets
const getAssets = async (req, res) => {
  const assets = await Asset.find({ userId: req.user.id });
  res.json(assets);
};

// CREATE asset
const createAsset = async (req, res) => {
  const asset = await Asset.create({
    ...req.body,
    userId: req.user.id
  });
  res.json(asset);
};

// UPDATE asset
const updateAsset = async (req, res) => {
  const asset = await Asset.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(asset);
};

// DELETE asset
const deleteAsset = async (req, res) => {
  await Asset.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};

module.exports = {
  getAssets,
  createAsset,
  updateAsset,
  deleteAsset
};
