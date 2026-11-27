sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"purchaseorder/managepo/test/integration/pages/POSetList.gen",
	"purchaseorder/managepo/test/integration/pages/POSetObjectPage.gen",
	"purchaseorder/managepo/test/integration/pages/POItemSetObjectPage.gen"
], function (JourneyRunner, POSetListGenerated, POSetObjectPageGenerated, POItemSetObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('purchaseorder/managepo') + '/test/flp.html#app-preview',
        pages: {
			onThePOSetListGenerated: POSetListGenerated,
			onThePOSetObjectPageGenerated: POSetObjectPageGenerated,
			onThePOItemSetObjectPageGenerated: POItemSetObjectPageGenerated
        },
        async: true
    });

    return runner;
});

