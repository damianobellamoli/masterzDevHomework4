const { expect } = require('chai');
const { ethers } = require('hardhat');

describe('NFTFactory', function () {
    let factory;
    let owner;

    beforeEach(async () => {
        const signers = await ethers.getSigners();
        owner = signers[1];

        const Factory = await ethers.getContractFactory('NFTFactory');
        factory = await Factory.deploy();
        await factory.waitForDeployment();
        console.log('NFTFactory deployed at: ', await factory.getAddress());
    });

    it('deploy 2 collezioni', async () => {
        await factory.deployCollection('NFT A', 'NA', owner.address);
        await factory.deployCollection('NFT B', 'NB', owner.address);

        expect(await factory.collectionCount()).to.equal(2);
        console.log('collection count: ', await factory.collectionCount());
    });

    it('mint su collezione creata', async () => {
        await factory.deployCollection('NFT A', 'NA', owner.address);

        const nftAddr = await factory.getCollectionAt(0);
        const nft = await ethers.getContractAt('StudentNFT', nftAddr);
        console.log('StudentNFT at: ', nftAddr);

        expect(await nft.owner()).to.equal(owner.address);

        await nft.connect(owner).mint(owner.address, 0);
        expect(await nft.ownerOf(0)).to.equal(owner.address);
    });
});
