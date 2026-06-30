const { expect } = require('chai');
const { ethers, upgrades } = require('hardhat');

describe('DocumentNotary', function () {
    let proxy;
    let signers;

    beforeEach(async () => {
        signers = await ethers.getSigners();
        const Notary = await ethers.getContractFactory('DocumentNotary');
        proxy = await upgrades.deployProxy(Notary, [], {
            initializer: 'initialize',
        });
        await proxy.waitForDeployment();
    });

    it('deploy proxy', async () => {
        const addr = await proxy.getAddress();
        console.log('DocumentNotary proxy at: ', addr);
        expect(await proxy.version()).to.equal(1);
    });

    it('notarize document', async () => {
        const docHash = ethers.id('test.pdf');
        await proxy.notarize(docHash);
        console.log('timestamp: ', await proxy.getTimestamp(docHash));
        expect(await proxy.getTimestamp(docHash)).to.be.gt(0);
    });

    it('upgrade to v2', async () => {
        const addr = await proxy.getAddress();
        const NotaryV2 = await ethers.getContractFactory('DocumentNotaryV2');
        const upgraded = await upgrades.upgradeProxy(addr, NotaryV2);

        const tx = await upgraded.setVersion(2);
        await tx.wait();
        console.log('version after upgrade: ', await upgraded.version());

        expect(await upgraded.version()).to.equal(2);

        const altroHash = ethers.id('altro.pdf');
        await upgraded.connect(signers[1]).notarizeWithAuthor(altroHash);
        expect(await upgraded.notarizedBy(altroHash)).to.equal(signers[1].address);
    });
});
