const fs = require('fs');
const { ethers } = require('hardhat');

async function main() {
    const [deployer] = await ethers.getSigners();
    console.log('deployer: ', deployer.address);

    const Factory = await ethers.getContractFactory('NFTFactory');
    const factory = await Factory.deploy();
    await factory.waitForDeployment();

    const factoryAddr = await factory.getAddress();
    console.log('NFTFactory deployed at: ', factoryAddr);

    const tx1 = await factory.deployCollection('NFT A', 'NA', deployer.address);
    await tx1.wait();
    const addr1 = await factory.getCollectionAt(0);
    console.log('collezione 1: ', addr1);

    const tx2 = await factory.deployCollection('NFT B', 'NB', deployer.address);
    await tx2.wait();
    const addr2 = await factory.getCollectionAt(1);
    console.log('collezione 2: ', addr2);

    if (!fs.existsSync('deployments')) {
        fs.mkdirSync('deployments');
    }
    fs.writeFileSync(
        'deployments/factory.json',
        JSON.stringify({
            factory: factoryAddr,
            collections: [addr1, addr2],
        })
    );
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
