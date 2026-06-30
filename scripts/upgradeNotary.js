const fs = require('fs');
const { ethers, upgrades } = require('hardhat');

async function main() {
    const file = 'deployments/notary.json';
    if (!fs.existsSync(file)) {
        throw new Error('run deployNotary.js first');
    }

    const saved = JSON.parse(fs.readFileSync(file, 'utf8'));

    const NotaryV2 = await ethers.getContractFactory('DocumentNotaryV2');
    const upgraded = await upgrades.upgradeProxy(saved.notaryProxy, NotaryV2);

    const tx1 = await upgraded.setVersion(2);
    await tx1.wait();

    const docHash = ethers.id('prova-v2');
    const tx2 = await upgraded.notarizeWithAuthor(docHash);
    await tx2.wait();

    console.log('version after upgrade: ', (await upgraded.version()).toString());

    saved.docHashV2 = docHash;
    fs.writeFileSync(file, JSON.stringify(saved));
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
