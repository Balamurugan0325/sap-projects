sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/viz/ui5/controls/common/feeds/FeedItem"
], function (Controller, FeedItem) {
    "use strict";

    return Controller.extend("project7.controller.View1", {
        onInit: function () {
            this.oVizFrame = this.byId("idVizFrame");

            // ensure initial chart settings
            this._setChartType("column");
        },

        /**
         * RadioButtonGroup select handler
         * Note: RadioButtonGroup 'select' gives selectedIndex (not selectedButton)
         */
        onChartTypeChange: function (oEvent) {
            var iSelectedIndex = oEvent.getParameter("selectedIndex");
            var aButtons = oEvent.getSource().getButtons();
            var sText = aButtons[iSelectedIndex].getText();

            var sVizType;
            if (sText === "Bar") {
                sVizType = "column";
            } else if (sText === "Radar") {
                sVizType = "radar";
            } else if (sText === "Pie") {
                sVizType = "pie";
            } else if (sText === "Donut") {
                sVizType = "donut";
            } else {
                sVizType = "column";
            }

            this._setChartType(sVizType);
        },

        /**
         * Centralized chart type switcher: set vizType, reset feeds, update props
         */
        _setChartType: function (sVizType) {
            var oViz = this.oVizFrame;

            // set chart type
            oViz.setVizType(sVizType);

            // remove existing feeds (safe call)
            if (typeof oViz.removeAllFeeds === "function") {
                oViz.removeAllFeeds();
            }

            // add correct feeds for type
            if (sVizType === "column" || sVizType === "radar") {
                oViz.addFeed(new FeedItem({
                    uid: "valueAxis",
                    type: "Measure",
                    values: ["SalesAmount"]
                }));
                oViz.addFeed(new FeedItem({
                    uid: "categoryAxis",
                    type: "Dimension",
                    values: ["Customer"]
                }));
            } else if (sVizType === "pie" || sVizType === "donut") {
                oViz.addFeed(new FeedItem({
                    uid: "size",
                    type: "Measure",
                    values: ["SalesAmount"]
                }));
                oViz.addFeed(new FeedItem({
                    uid: "color",
                    type: "Dimension",
                    values: ["Customer"]
                }));
            }

            // update viz properties for visibility, labels etc.
            var oProps = {
                plotArea: {
                    dataLabel: { visible: true }
                },
                legend: { visible: true },
                title: {
                    visible: true,
                    text: "Sales by Customer (" + sVizType.charAt(0).toUpperCase() + sVizType.slice(1) + ")"
                }
            };

            // hide axes for pie/donut to avoid visual noise
            if (sVizType === "pie" || sVizType === "donut") {
                oProps.valueAxis = { visible: false };
                oProps.categoryAxis = { visible: false };
            }

            oViz.setVizProperties(oProps);

            // force a render/update (safe)
            if (typeof oViz.invalidate === "function") {
                oViz.invalidate();
            }
        }
    });
});
