sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("project6.controller.View1", {
        onInit() {
            this.oRouter=this.getOwnerComponent().getRouter();
        },
        onSelect:function(oSelect){
            var oPath=oSelect.getParameter("listItem");
            var oContext = oPath.getBindingContext();
            var pId = oContext.getProperty("ProductID");
            console.log(pId);
            this.oRouter.navTo("RouteView2",{
                productid:pId
            });
        }
    });
});