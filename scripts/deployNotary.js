const fs = require('fs');
const { ethers, upgrades } = require('hardhat');

async function main() {
    const [deployer] = await ethers.getSigners();
    console.log('deployer: ', deployer.address);

    const Notary = await ethers.getContractFactory('DocumentNotary');
    const proxy = await upgrades.deployProxy(Notary, [], {
        initializer: 'initialize',
    });
    await proxy.waitForDeployment();

    const proxyAddress = await proxy.getAddress();
    console.log('DocumentNotary proxy at: ', proxyAddress);

    const docHash = ethers.id('prova-notarizzazione');
    const tx = await proxy.notarize(docHash);
    await tx.wait();

    if (!fs.existsSync('deployments')) {
        fs.mkdirSync('deployments');
    }
    fs.writeFileSync(
        'deployments/notary.json',
        JSON.stringify({ notaryProxy: proxyAddress, docHash })
    );
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
