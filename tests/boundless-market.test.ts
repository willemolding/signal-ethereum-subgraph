import {
  assert,
  describe,
  test,
  clearStore,
  beforeAll,
  afterAll,
} from "matchstick-as/assembly/index";
import { logStore } from "matchstick-as/assembly/store";
import { BigInt, Address, Bytes, ethereum } from "@graphprotocol/graph-ts";
import { createProofDeliveredEvent } from "./boundless-market-utils";
import { handleProofDelivered } from "../src/boundless-market";

describe("Describe entity assertions", () => {
  beforeAll(() => {});

  afterAll(() => {
    clearStore();
  });

  test("SignalEthereumProof created and stored", () => {
    createGoodProofDeliveredEvent();
    
    assert.entityCount("SignalEthereumProof", 1);

    logStore();

    assert.fieldEquals(
      "SignalEthereumProof",
      "0x31b628ad0a8126504a7859e90a00a59e3daec9f7aea95507877c008a086228a2",
      "finalizedSlot",
      "12623840"
    );
  });

  test("Handles duplicate requestIds", () => {
    createGoodProofDeliveredEvent();
    createGoodProofDeliveredEvent();

    assert.entityCount("SignalEthereumProof", 1);
  });
});

function createGoodProofDeliveredEvent(): void {
  // This is a known good ProofDelivered event from the marketplace
  let newCallbackFailedEvent = createProofDeliveredEvent(
    BigInt.fromString(
      "9104361267006438375102801946531252857863386995684165420287"
    ), // requestId
    Address.fromString("0x72B480DC22d2B69651d451dF9942F2f6d0ee8E69"), // prover
    // requestDigest
    Bytes.fromHexString(
      "0x0ccb3d146a7f64e78cc1d146acc26912138ea39bb79b4ca74423389d61b2c30e"
    ) as Bytes,
    // claimDigest
    Bytes.fromHexString(
      "0x837bf19130bb2a74d27d6ffdf891cb9a72936c91d5371842cacfaec4848d55f6"
    ) as Bytes,
    1, // fulfillmentDataType
    // fulfillmentData (imageId | journal)
    Bytes.fromHexString(
      "0x00000000000000000000000000000000000000000000000000000000000000200ccb3d146a7f64e78cc1d146acc26912138ea39bb79b4ca74423389d61b2c30e0000000000000000000000000000000000000000000000000000000000000040000000000000000000000000000000000000000000000000000000000000012000000000000000000000000000000000000000000000000000000000000604ff3b45b749f609d208eb38c0334e95ec964fda8d4b52af5f0abd5577faa766419900000000000000000000000000000000000000000000000000000000000604fe050353b6de2d6f23f81455f9d1180723e0ecf5061cadbf39c35825b09630e3d00000000000000000000000000000000000000000000000000000000000060500e2525af67f714924c43f9c632f4356c3f3dd1b01347c84a540ba1ee75c27ec2300000000000000000000000000000000000000000000000000000000000604ff3b45b749f609d208eb38c0334e95ec964fda8d4b52af5f0abd5577faa76641990000000000000000000000000000000000000000000000000000000000c09fe0"
    ) as Bytes,
    // seal
    Bytes.fromHexString(
      "0x73c457ba22e681871d4134977895c54bb3283e8d0054850c30b875a17879cd6496a4771e1953354ea1f4f7c7d126945969072384347a0d8111ff3b7e9a6eec68b739d79d08f9f9551eeb4427a752f37df21ed7299026ba6790cd8a2c2715814b31181c3524e6e89e519c46fbd16ba2a2b54f73e69cd1f04848708a4ab7ed1e9b44a363a62e9b9df076a338722fd87cb2cb08ffbde601d0661fa304272533512c068b9f9d0d1e1cd70d11c3966ff37d4695fe8481c8855886928991f0aa7315a0e13f0165249a3d18909d1d68e5ea76f8f199af161f148838e3ee09a2c465da5377966d1526943c66ff9f94beb613f3a85b9ea6e9f68775a397a5aec7072b1e02dfd8033b"
    ) as Bytes
  );
  handleProofDelivered(newCallbackFailedEvent);
}
