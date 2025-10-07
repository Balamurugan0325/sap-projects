sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/viz/ui5/data/FlattenedDataset",
    "sap/viz/ui5/controls/common/feeds/FeedItem"
], (Controller, JSONModel, FlattenedDataset, FeedItem) => {
    "use strict";

    return Controller.extend("project5.controller.View1", {
        onInit() {
            this._initModels();

            // initial state
            this._currentDataset = "medium";
            this._currentSeries = 1;

            // render initial chart
            this._bindVizFrame();
        },

        // Prepare all datasets
        _initModels: function () {
            this._oAllData = {
                small: [
                    { "Market": "Market A", "Revenue": 500000, "Profit": 200000 },
                    { "Market": "Market B", "Revenue": 300000, "Profit": 100000 }
                ],
                medium: [
                    { "Market": "Choices Franchise 1", "Revenue": 3330000, "Profit": 1200000 },
                    { "Market": "Donald's Market", "Revenue": 3310000, "Profit": 1100000 },
                    { "Market": "Choices Franchise 3", "Revenue": 2090000, "Profit": 800000 },
                    { "Market": "Choices Franchise 6", "Revenue": 1930000, "Profit": 720000 },
                    { "Market": "BC Market", "Revenue": 1880000, "Profit": 650000 }
                ],
                large: [
                    { "Market": "Big Market 1", "Revenue": 4000000, "Profit": 1800000 },
                    { "Market": "Big Market 2", "Revenue": 3800000, "Profit": 1600000 },
                    { "Market": "Big Market 3", "Revenue": 3600000, "Profit": 1500000 },
                    { "Market": "Big Market 4", "Revenue": 3400000, "Profit": 1400000 },
                    { "Market": "Big Market 5", "Revenue": 3200000, "Profit": 1200000 },
                    { "Market": "Big Market 6", "Revenue": 3000000, "Profit": 1300000 },
                    { "Market": "Big Market 7", "Revenue": 2800000, "Profit": 1100000 }
                ]
            };

            var oModel = new JSONModel({ RevenueSet: this._oAllData.medium });
            this.getView().setModel(oModel);
        },

        // (Re)bind the chart with current dataset + series

        _bindVizFrame: function () {
            var oVizFrame = this.getView().byId("idVizFrame");

            // clear previous setup
            oVizFrame.setDataset(null);
            oVizFrame.removeAllFeeds();

            // build measures dynamically
            var aMeasures = [{
                name: "Revenue",
                value: "{Revenue}"
            }];

            if (this._currentSeries === 2) {
                aMeasures.push({
                    name: "Profit",
                    value: "{Profit}"
                });
            }

            // dataset
            var oDataset = new FlattenedDataset({
                dimensions: [{
                    name: "Market",
                    value: "{Market}"
                }],
                measures: aMeasures,
                data: { path: "/RevenueSet" }
            });

            // set dataset
            oVizFrame.setDataset(oDataset);

            // feeds
            oVizFrame.addFeed(new FeedItem({
                uid: "categoryAxis",
                type: "Dimension",
                values: ["Market"]
            }));

            oVizFrame.addFeed(new FeedItem({
                uid: "valueAxis",
                type: "Measure",
                values: this._currentSeries === 2 ? ["Revenue", "Profit"] : ["Revenue"]
            }));

            // --- NEW LOGIC: Adjust bar size based on dataset ---
            let oBarSize = {};
            if (this._currentDataset === "small") {
                oBarSize = { width: 80, gap: 2 };  // wider bars
            } else if (this._currentDataset === "medium") {
                oBarSize = { width: 50, gap: 5 };  // default size
            } else if (this._currentDataset === "large") {
                oBarSize = { width: 20, gap: 10 }; // thinner bars
            }

            // viz props
            oVizFrame.setVizProperties({
                plotArea: { 
                    dataLabel: { visible: true },
                    bar: oBarSize   // apply bar size settings
                },
                valueAxis: { title: { visible: false } },
                categoryAxis: { title: { visible: false } }
            });
        },

        // === Event Handlers ===

        // Dataset toggle
        onDatasetChange: function (oEvent) {
            var oRBGroup = oEvent.getSource();
            var iIndex = oRBGroup.getSelectedIndex();
            var oButton = oRBGroup.getButtons()[iIndex];

            // Trim to ensure no trailing spaces
            var sKey = oButton.getText().trim().toLowerCase();

            this._currentDataset = sKey;

            var oModel = this.getView().getModel();
            oModel.setData({ RevenueSet: this._oAllData[this._currentDataset] });

            this._bindVizFrame();
        },

        // Series toggle
        onSeriesChange: function (oEvent) {
            var oRBGroup = oEvent.getSource();
            var iIndex = oRBGroup.getSelectedIndex();
            var sKey = oRBGroup.getButtons()[iIndex].getCustomData()[0].getValue();

            this._currentSeries = parseInt(sKey, 10);
            this._bindVizFrame();
        },

        // Value Label toggle
        onValueLabelToggle: function (oEvent) {
            var bState = oEvent.getParameter("state");
            this.getView().byId("idVizFrame").setVizProperties({
                plotArea: { dataLabel: { visible: bState } }
            });
        },

        // Axis Title toggle
        onAxisTitleToggle: function (oEvent) {
            var bState = oEvent.getParameter("state");
            this.getView().byId("idVizFrame").setVizProperties({
                valueAxis: { title: { visible: bState, text: "Revenue / Profit" } },
                categoryAxis: { title: { visible: bState, text: "Market" } }
            });
        }
    });
});