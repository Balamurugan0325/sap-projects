sap.ui.define([
    "sap/ui/core/mvc/Controller"
],(Controller)=>{
    "use strict";
    return Controller.extend("project2.controller.View3",{
        onInit(){
            this.oRouter = this.getOwnerComponent().getRouter();
            this.oRouter.getRoute("RouteView3").attachMatched(this.navigate, this);
        },
        navigate: function (oEvent) {
            const sProductId = decodeURIComponent(oEvent.getParameter("arguments").userid);
            console.log("Decoded Product ID:", sProductId);

            const oModel = this.getOwnerComponent().getModel();

            // find index of product
            const aProducts = oModel.getProperty("/products");
            const iIndex = aProducts.findIndex(p => p.Fname === sProductId);

            if (iIndex !== -1) {
                // bind directly to the product path in the main model
                const sPath = "/products/" + iIndex;
                this.getView().setModel(oModel);   // use global model
                this.getView().bindElement(sPath); // bind to that product
            }
        }
    })
})