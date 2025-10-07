sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller,JSONModel) => {
    "use strict";

    return Controller.extend("project6.controller.View2", {
        onInit() {
            this.oRouter = this.getOwnerComponent().getRouter();
            this.oRouter.getRoute("RouteView2").attachMatched(this.navigate, this);
        },
        navigate: function (oEvent) {
            var sProductID = oEvent.getParameter("arguments").productid;
            console.log(sProductID);

            var oMainModel = this.getOwnerComponent().getModel(); // global model
            var aProducts = oMainModel.getProperty("/products");

            if (!aProducts) {
                console.error("Products not loaded!");
                return;
            }

            var oProduct = aProducts.find(p => p.ProductID === sProductID);

            if (oProduct) {
                var oFilteredModel = new JSONModel({
                    filteredData: oProduct.chartData
                });
                this.getView().setModel(oFilteredModel);
            } else {
                console.error("Product not found: " + sProductID);
            }
        }
    });
});