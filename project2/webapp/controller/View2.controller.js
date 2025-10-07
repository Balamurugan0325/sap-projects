sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("project2.controller.View2", {
        onInit() {
            this.oRouter = this.getOwnerComponent().getRouter();
            this.oRouter.getRoute("RouteView2").attachMatched(this.navigate, this);
        },
        navigate: function (oEvent) {
            const sProductId = decodeURIComponent(oEvent.getParameter("arguments").productid);
            console.log("Decoded Product ID:", sProductId);

            const oModel = this.getOwnerComponent().getModel();

            // find index of product
            const aProducts = oModel.getProperty("/products");
            const iIndex = aProducts.findIndex(p => p.ProductID === sProductId);

            if (iIndex !== -1) {
                // bind directly to the product path in the main model
                const sPath = "/products/" + iIndex;
                this.getView().setModel(oModel);   // use global model
                this.getView().bindElement(sPath); // bind to that product
            }
        },
        onSelect:function(oSelect){
            var oPath=oSelect.getParameter("listItem");
            var oContext = oPath.getBindingContext();
            var pId = oContext.getProperty("Fname");
            console.log(pId);
            this.oRouter.navTo("RouteView3",{
                userid:pId
            });
        }
    });
});