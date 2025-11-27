sap.ui.define([
    "sap/ui/core/mvc/Controller",    
    "project2/model/formatter"
], (Controller, formatter) => {
    "use strict";

    return Controller.extend("project2.controller.Detail", {
        format: formatter,
        onInit() {
            var oRouter = this.getOwnerComponent().getRouter();

            // Option 1: Attach to the general routeMatched event on the Router
            oRouter.attachRouteMatched(this._onRouteMatched, this);
        },
        oBack() {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("Main");
        },
        _onRouteMatched: function (oEvent) {
            var oArgs = oEvent.getParameter("arguments");
            var sId = parseInt(oArgs.csId); // Access the 'id' parameter            
            var oModel = this.getView().getModel();
            oModel.read("/Products(" + sId + ")", {
                success: function (oData) {
                    this.getView().getModel("oModel").setProperty("/details", oData)
                    
                }.bind(this),
                error: function (oError) {
                    // Handle error
                }
            });
        },
        oupdate(){
            
        }

    });
});