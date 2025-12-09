/*global QUnit*/

sap.ui.define([
	"zexcelvalidatorapp/controller/zexcel_validator_app_Master.controller"
], function (Controller) {
	"use strict";

	QUnit.module("zexcel_validator_app_Master Controller");

	QUnit.test("I should test the zexcel_validator_app_Master controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
