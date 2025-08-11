sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.ui5.trng.samplea.controller.View1", {
        onInit() {
        },

        clearInputs: function () {
            var oView = this.getView();
            var oSimpleForm = oView.byId("form0");
        
            if (oSimpleForm) {
                var aContent = oSimpleForm.getContent();
                if (aContent && aContent.length > 0) {
                    aContent.forEach(function (oControl) {
                        if (oControl instanceof sap.m.Input || oControl instanceof sap.m.Select) {
                            oControl.setValue("");
                        }
                    });
                }
            }
        },

        onClearButton: function () {
            this.clearInputs();
        }
    });
});