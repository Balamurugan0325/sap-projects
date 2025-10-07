sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("project3.controller.View1", {
        onInit() {
        },
        onEdit:function(oEvent){
            var that=this;
            var oModel=this.getOwnerComponent().getModel();
            oModel.setUseBatch(false);
            if(oEvent.getSource().getText()==="Edit"){
                oEvent.getSource().setText("Submit");
                oEvent.getSource().getParent().getCells()[3];
            }
            else{
                oEvent.getSource().setText("Edit");
                oEvent.getSource().getParent().getParent().getCells()[3];
                var oInput=oEvent.getSource().getParent().getParent().getCells()[3].getValue();
                var oId=oEvent.getSource().getBindingContext().getProperty("ID");
                oModel.update("/Products(" + oId + ")", { Rating:oInput }, {
                    success:function(odata){
                        that.getView().byId("idTab").getModel().refresh();
                    },error:function(oError){
                        console.log(oError)
                    }
                })
            }
        },
        onDelete:function(oEvent){
            var that=this;
            var oModel=this.getOwnerComponent().getModel();
            oModel.setUseBatch(false);
            var oId=oEvent.getSource().getBindingContext().getProperty("ID");
            oModel.remove("/Products("+oId+")",{
                success:function(odata){
                    that.getView().byId("idTab").getModel().refresh();
                },error:function(oError){
                    console.log(oError)
                }
            })
        },
        onDuplicate:function(oEvent){
            var that=this;
            var oModel=this.getOwnerComponent().getModel();
            oModel.setUseBatch(false);
            var oDupData=oEvent.getSource().getBindingContext().getObject();
            oDupData.ID=100+oDupData.ID;
            oModel.create("/Products",oDupData,{
                success:function(odata){
                    that.getView().byId("idTab").getModel().refresh();
                },error:function(oError){
                    console.log(oError)
                }
            })
        }
    });
});