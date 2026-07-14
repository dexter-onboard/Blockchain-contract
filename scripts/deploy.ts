import { ethers } from "hardhat";
import * as fs from "fs";
import * as path from "path";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying SimpleRegistry with:", deployer.address);

  const factory = await ethers.getContractFactory("SimpleRegistry");
  const registry = await factory.deploy();
  await registry.waitForDeployment();

  const address = await registry.getAddress();
  console.log("SimpleRegistry deployed to:", address);

  const artifactPath = path.join(
    __dirname,
    "..",
    "artifacts",
    "contracts",
    "SimpleRegistry.sol",
    "SimpleRegistry.json",
  );
  const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));

  const outDir = path.join(__dirname, "..", "exports");
  fs.mkdirSync(outDir, { recursive: true });

  const exportPayload = {
    address,
    abi: artifact.abi,
    network: (await ethers.provider.getNetwork()).name,
    chainId: Number((await ethers.provider.getNetwork()).chainId),
    deployedAt: new Date().toISOString(),
  };

  fs.writeFileSync(
    path.join(outDir, "SimpleRegistry.json"),
    JSON.stringify(exportPayload, null, 2),
  );
  console.log("ABI + address written to exports/SimpleRegistry.json");
  console.log("Copy address into backend CONTRACT_ADDRESS and frontend VITE_CONTRACT_ADDRESS");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
