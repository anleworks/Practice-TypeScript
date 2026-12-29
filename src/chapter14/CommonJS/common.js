console.log("Video 138 CJS vs ESModule");

const testCommon = (value) => {
  console.log("Test Common", value);
};
// @ts-ignore
module.exports = { testCommon };
