import { expect } from "chai";
import { ethers } from "hardhat";

describe("SimpleRegistry", () => {
  it("sets a value and emits ValueSet", async () => {
    const [owner] = await ethers.getSigners();
    const factory = await ethers.getContractFactory("SimpleRegistry");
    const registry = await factory.deploy();
    await registry.waitForDeployment();

    await expect(registry.setValue("hello")).to.emit(registry, "ValueSet");

    expect(await registry.getValue(owner.address)).to.equal("hello");
    expect(await registry.entryCount()).to.equal(1n);
  });

  it("clears a value and emits ValueCleared", async () => {
    const [owner] = await ethers.getSigners();
    const factory = await ethers.getContractFactory("SimpleRegistry");
    const registry = await factory.deploy();
    await registry.waitForDeployment();

    await registry.setValue("hello");
    await expect(registry.clearValue()).to.emit(registry, "ValueCleared");

    expect(await registry.getValue(owner.address)).to.equal("");
  });

  it("rejects empty values", async () => {
    const factory = await ethers.getContractFactory("SimpleRegistry");
    const registry = await factory.deploy();
    await registry.waitForDeployment();

    await expect(registry.setValue("")).to.be.revertedWith("Empty value");
  });
});
