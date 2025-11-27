sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
    "sap/ui/model/Filter",
	"sap/ui/model/FilterOperator",
    "project2/model/formatter",
    "sap/m/MessageToast"
], (Controller, Fragment, Filter, FilterOperator, formatter, MessageToast ) => {
    "use strict";

    return Controller.extend("project2.controller.Main", {
        format: formatter,
        onInit() {

        },
        oObject(oEvent) {

            // Get the source of the event (the button itself)
           var oDetails = oEvent.getSource().getBindingContext().getObject();
            //this.getView().getModel("oModel").setData(oDetails);
           this.getView().getModel("oModel").setProperty("/details", oDetails);
           var oRouter = this.getOwnerComponent().getRouter();
           oRouter.navTo("Detail", { csId: oEvent.getSource().getBindingContext().getObject().ID });

            
            

        },
        oAddData(){
            if (!this.oFragment) {
                this.oFragment = sap.ui.xmlfragment("project2.view.fragments.DetailFragment", this);
                //jQuery.sap.syncStyleClass("sapUiSizeCompact", this.getView(), this._oAddPartnerF4Help);
                this.getView().addDependent(this.oFragment);
               
            }
             this.oFragment.open();
        },

        onCloseDialog() {
            this.oFragment.close();
        },
        oFilterLive(oEvent){
            var aFilter = [];
			var sQuery = oEvent.getParameters().value;
			if (sQuery) {
				aFilter.push(new Filter("ID", FilterOperator.EQ, sQuery));
			}

			// filter binding
			const oList = this.byId("oList");
			const oBinding = oList.getBinding("items");
			oBinding.filter(aFilter);
        },
        oAdd(){
            var oData = {
                "ID": this.getView().byId("oList").getItems().length,
                "Name": sap.ui.getCore().byId("oName").getValue(),
                "Description": sap.ui.getCore().byId("oDes").getValue(),
                "Price": sap.ui.getCore().byId("oPrice").getValue(),
                "ReleaseDate": sap.ui.getCore().byId("oDate").getValue()
            }
            this.getView().getModel().update("/Products", oData, {
                headers: {
            "Content-ID": 1 // Ensure this is an integer
        },
				success: (function(oData) {

				}).bind(this),
				error: (function(error) {
                    
				}).bind(this)
			});
            this.oFragment.close();
        },
        onDelete : function () {
		    var oContext,
		        oSelected = this.byId("oList").getSelectedItem(),
		        sUserName;
 
		    if (oSelected) {
		        oContext = oSelected.getBindingContext();
		        sUserName = oContext.getProperty("ID");
                var sPath = oContext.getPath();
                var oModel = this.getView().getModel();
		        oModel.remove(sPath, {
                     headers: {
            "Content-ID": 1 // Ensure this is an integer
        },
                    success: function() {
                        MessageToast.show("Item deleted successfully.");
                    },
                    error: function(oError) {
                        
                    }
                });
		    }
		},

    });
});