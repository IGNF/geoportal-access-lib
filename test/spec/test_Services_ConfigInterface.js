/* global describe, it */

import { expect } from "chai";

import ConfigInterface from "../../src/Services/Config/ConfigInterface";

describe("-- Test ConfigInterface --", function () {
    function getLayerParams (styles, formats, serverUrl) {
        var config = new ConfigInterface();
        var layerId = "test$GEOPORTAIL:OGC:WMS";
        config.generalOptions.apiKeys.testKey = [layerId];
        config.layers[layerId] = {
            serviceParams : {
                serverUrl : { testKey : serverUrl || "https://example.com/wms" },
                version : "1.3.0"
            },
            styles : styles,
            formats : formats,
            defaultProjection : "EPSG:3857",
            globalConstraint : {},
            legends : [],
            title : "Test",
            description : "",
            metadata : []
        };

        return config.getLayerParams("test", "WMS");
    }

    it("uses styles and formats marked as current", function () {
        var params = getLayerParams(
            [{ name : "first" }, { name : "default", current : true }],
            [{ name : "first-format" }, { name : "default-format", current : true }]
        );

        expect(params.styles).to.equal("default");
        expect(params.format).to.equal("default-format");
    });

    it("falls back to the first style and format when none is current", function () {
        var params = getLayerParams(
            [{ name : "first" }, { name : "second" }],
            [{ name : "first-format" }, { name : "second-format" }]
        );

        expect(params.styles).to.equal("first");
        expect(params.format).to.equal("first-format");
    });

    it("uses the configured default style for vector WMS", function () {
        var params = getLayerParams(
            [{ name : "first" }, { name : "vector-default", current : true }],
            [{ name : "format" }],
            "https://example.com/v/wms"
        );

        expect(params.styles).to.equal("vector-default");
    });

    it("returns empty strings when no styles or formats are available", function () {
        var emptyLists = getLayerParams([], []);
        var missingLists = getLayerParams();

        expect(emptyLists.styles).to.equal("");
        expect(emptyLists.format).to.equal("");
        expect(missingLists.styles).to.equal("");
        expect(missingLists.format).to.equal("");
    });
});
