const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const PropertyRegistry = await hre.ethers.getContractFactory("PropertyRegistry");
  const registry = await PropertyRegistry.deploy();
  
  await registry.waitForDeployment();

  const address = await registry.getAddress();
  console.log("PropertyRegistry deployed to:", address);

  const artifact = await hre.artifacts.readArtifact("PropertyRegistry");
  const outDir = path.join(__dirname, "..", "src", "contracts");
  fs.mkdirSync(outDir, { recursive: true });

  const outFile = path.join(outDir, "PropertyRegistry.json");
  fs.writeFileSync(outFile, JSON.stringify({ address, abi: artifact.abi }, null, 2));

  console.log("ABI + address written to:", outFile);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
