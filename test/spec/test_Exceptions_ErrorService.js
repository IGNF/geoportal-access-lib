/* global describe, it */

import { expect } from "chai";

import ErrorService from "../../src/Exceptions/ErrorService";

describe("-- Test ErrorService --", function () {
    it("creates an Error instance with the expected message and defaults", function () {
        var error = new ErrorService("failure");

        expect(error).to.be.instanceOf(Error);
        expect(error).to.be.instanceOf(ErrorService);
        expect(error.message).to.equal("failure");
        expect(error.status).to.equal(-1);
        expect(error.type).to.equal(ErrorService.TYPE_UNKERR);
    });
});
