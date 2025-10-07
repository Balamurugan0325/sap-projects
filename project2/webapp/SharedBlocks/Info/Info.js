sap.ui.define([
    "sap/uxap/BlockBase"
],function(BlockBase){
    "use strict";
    var InfoBlock=BlockBase.extend("project2.SharedBlocks.Info.Info",{
        metadata:{
            views:{
                Collapsed:{
                    viewName:"project2.SharedBlocks.Info.Info",
                    type:"XML"
                },
                Expanded:{
                    viewName:"project2.SharedBlocks.Info.Info",
                    type:"XML"
                }
            }
        }
    });
    return InfoBlock;
})