// Preload only in the smoke-test child process. A release must work from its
// packaged snapshot even when the public API is down or on a different build.
// The live-lint suites exercise real HTTP separately against loopback fixtures.
globalThis.fetch = async () => {
  throw new TypeError("Network disabled for bundled package smoke tests");
};
