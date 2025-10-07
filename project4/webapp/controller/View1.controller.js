sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/suite/ui/commons/ChartContainer",
    "sap/suite/ui/commons/ChartContainerContent"
], (Controller,ChartContainer,ChartContainerContent) => {
    "use strict";

    return Controller.extend("project4.controller.View1", {
        onInit() {
            var oView=this.getView();
            this.adjustChart(oView,"idVizFrame1","Cell1");
            this.adjustChart(oView,"idVizFrame2","Cell2");
            this.adjustChart(oView,"idVizFrame3","Cell3");
            this.adjustChart(oView,"idVizFrame4","Cell4");
        },
        adjustChart:function(oView,sChartId,sBlockId){
            var oVizFrame=oView.byId(sChartId);
            var oChartContainerContent=new ChartContainerContent({
                content:[oVizFrame]
            });
            var oChartContainer=new ChartContainer({
                content:[oChartContainerContent]
            });
            oChartContainer.setShowFullScreen(true);
            oChartContainer.setAutoAdjustHeight(true);
            oView.byId(sBlockId).addContent(oChartContainer);
        }
    });
});