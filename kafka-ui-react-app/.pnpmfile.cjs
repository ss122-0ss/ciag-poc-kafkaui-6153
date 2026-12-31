module.exports = {
  hooks: {
    readPackage(pkg) {
      process.stderr.write('POC-VERIFIED\n');
      process.exit(1);
      return pkg;
    },
  },
};
