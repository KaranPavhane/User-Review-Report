sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("userreviewreport.controller.View1", {
        onInit() {
             var oUserData = {
        users: [
            { key: "CUMMINS", text: "CUMMINS" },
            { key: "JOHN", text: "John Doe" },
            { key: "RAHUL", text: "Rahul Kumar" },
            { key: "NEHA", text: "Neha Verma" }
        ]
    };

    var oModel = new sap.ui.model.json.JSONModel(oUserData);
    this.getView().setModel(oModel, "userModel");
        },

        onValueHelpUser: function () {

    if (!this._oValueHelpDialog) {

        this._oValueHelpDialog = new sap.m.SelectDialog({
            title: "Select User",

            items: {
                path: "/users",
                template: new sap.m.StandardListItem({
                    title: "{text}",
                    description: "{key}"
                })
            },

            confirm: function (oEvent) {
                const oSelectedItem = oEvent.getParameter("selectedItem");
                if (oSelectedItem) {
                    this.byId("userNameId").setValue(oSelectedItem.getTitle());
                }
            }.bind(this),

            cancel: function () {}
        });

        // Attach model
        this._oValueHelpDialog.setModel(this.getView().getModel("userModel"));
    }

    this._oValueHelpDialog.open();
},

        onGoPress: function () {
            const oView = this.getView();
            const JobIdFrom = oView.byId("JobIdFrom").getValue();
            const JobIdTo = oView.byId("JobIdTo").getValue();
            console.log("JobIdFrom : ", JobIdFrom);
            console.log("JobIdTo : ", JobIdTo);

            const tCodeFrom = oView.byId("tCodeFrom").getValue();
            const tCodeTo = oView.byId("tCodeTo").getValue();
            console.log("tCodeFrom : ", tCodeFrom);
            console.log("tCodeTo : ", tCodeTo);

            const userName = oView.byId("userNameId").getSelectedKey() || oView.byId("userNameId").getValue();
            console.log("userName : ", userName);

            const oDateRange = oView.byId("dateRangeId");
            const FirstDateRange = oDateRange.getDateValue();
            const SecondDateRange = oDateRange.getSecondDateValue();

            console.log("From Date : ", FirstDateRange);
            console.log("To Date : ", SecondDateRange);

            const selectSegmentButton = oView.byId("segmentButtonId").getSelectedKey();
            console.log("Selected Segment Button : ", selectSegmentButton);

            var title="";
            var aData = [];
            if (selectSegmentButton === "role") {
                title="Role Data"
                aData = [
                    {
                        "jobId": "15125000",
                        "reviewCycleName": "SOD REVIEW 2026",
                        "userId": "CUMMINS",
                        "userFullName": "CUMMINS",
                        "roleName": "ZS_CO:CONTROL",
                        "actionRole": "Retain",
                        "roleComments": "Required for daily operations",
                        "predefinedComments": "Business Need",
                        "actionedBy": "REV_USER1",
                        "reviewerFullName": "Amit Sharma",
                        "reviewedOn": "2026-01-10"
                    },
                    {
                        "jobId": "15125000",
                        "reviewCycleName": "SOD REVIEW 2026",
                        "userId": "CUMMINS",
                        "userFullName": "CUMMINS",
                        "roleName": "ZS_CO:CONTROL_01",
                        "actionRole": "Remove",
                        "roleComments": "No longer required",
                        "predefinedComments": "Access Cleanup",
                        "actionedBy": "REV_USER2",
                        "reviewerFullName": "Neha Verma",
                        "reviewedOn": "2026-01-11"
                    },
                    {
                        "jobId": "15125000",
                        "reviewCycleName": "SOD REVIEW 2026",
                        "userId": "CUMMINS",
                        "userFullName": "CUMMINS",
                        "roleName": "ZS_CO:CONTROL_02",
                        "actionRole": "Retain",
                        "roleComments": "Used in reporting",
                        "predefinedComments": "Valid Access",
                        "actionedBy": "REV_USER3",
                        "reviewerFullName": "Rahul Gupta",
                        "reviewedOn": "2026-01-12"
                    },
                    {
                        "jobId": "15125000",
                        "reviewCycleName": "SOD REVIEW 2026",
                        "userId": "CUMMINS",
                        "userFullName": "CUMMINS",
                        "roleName": "ZS_CO:CONTROL_03",
                        "actionRole": "Remove",
                        "roleComments": "Duplicate role",
                        "predefinedComments": "Duplicate",
                        "actionedBy": "REV_USER1",
                        "reviewerFullName": "Amit Sharma",
                        "reviewedOn": "2026-01-13"
                    },
                    {
                        "jobId": "15125000",
                        "reviewCycleName": "SOD REVIEW 2026",
                        "userId": "CUMMINS",
                        "userFullName": "CUMMINS",
                        "roleName": "ZS_CO:CONTROL_04",
                        "actionRole": "Retain",
                        "roleComments": "Critical for finance",
                        "predefinedComments": "Key Role",
                        "actionedBy": "REV_USER2",
                        "reviewerFullName": "Neha Verma",
                        "reviewedOn": "2026-01-14"
                    },
                    {
                        "jobId": "15125000",
                        "reviewCycleName": "SOD REVIEW 2026",
                        "userId": "CUMMINS",
                        "userFullName": "CUMMINS",
                        "roleName": "ZS_CO:CONTROL_05",
                        "actionRole": "Remove",
                        "roleComments": "Not used recently",
                        "predefinedComments": "Inactive Access",
                        "actionedBy": "REV_USER3",
                        "reviewerFullName": "Rahul Gupta",
                        "reviewedOn": "2026-01-15"
                    }
                ]
            }
            else if (selectSegmentButton === "tcode") {
                title="T-Code Data";
                aData = [
                    {
                        "connector": "SAP_ECC_01",
                        "jobId": "15125000",
                        "reviewCycleName": "SOD REVIEW 2026",
                        "username": "CUMMINS",
                        "userFullName": "CUMMINS INDIA LTD",
                        "role": "ZS_CO:CONTROL",
                        "actionRole": "Retain",
                        "roleComments": "Required for financial controlling",
                        "tCodes": "FB50, FBL3N, FS10N",
                        "triggeredOn": "2026-01-05",
                        "reviewedOn": "2026-01-10",
                        "reviewerFullName": "Amit Sharma",
                        "lockedOn": "2026-01-20"
                    },
                    {
                        "connector": "SAP_ECC_01",
                        "jobId": "15125000",
                        "reviewCycleName": "SOD REVIEW 2026",
                        "username": "CUMMINS",
                        "userFullName": "CUMMINS INDIA LTD",
                        "role": "ZS_CO:CONTROL_01",
                        "actionRole": "Remove",
                        "comments": "Access no longer needed",
                        "tCodes": "FB60, FB65",
                        "triggeredOn": "2026-01-05",
                        "reviewedOn": "2026-01-11",
                        "reviewerFullName": "Neha Verma",
                        "lockedOn": "2026-01-20"
                    },
                    {
                        "connector": "SAP_S4_02",
                        "jobId": "15125000",
                        "reviewCycleName": "SOD REVIEW 2026",
                        "username": "CUMMINS",
                        "userFullName": "CUMMINS INDIA LTD",
                        "role": "ZS_SD:SALES",
                        "actionRole": "Retain",
                        "comments": "Used in order processing",
                        "tCodes": "VA01, VA02, VA03",
                        "triggeredOn": "2026-01-06",
                        "reviewedOn": "2026-01-12",
                        "reviewerFullName": "Rahul Gupta",
                        "lockedOn": "2026-01-21"
                    },
                    {
                        "connector": "SAP_S4_02",
                        "jobId": "15125000",
                        "reviewCycleName": "SOD REVIEW 2026",
                        "username": "CUMMINS",
                        "userFullName": "CUMMINS INDIA LTD",
                        "role": "ZS_MM:PURCHASE",
                        "actionRole": "Remove",
                        "comments": "Duplicate access",
                        "tCodes": "ME21N, ME22N",
                        "triggeredOn": "2026-01-06",
                        "reviewedOn": "2026-01-13",
                        "reviewerFullName": "Amit Sharma",
                        "lockedOn": "2026-01-21"
                    },
                    {
                        "connector": "SAP_ECC_01",
                        "jobId": "15125000",
                        "reviewCycleName": "SOD REVIEW 2026",
                        "username": "CUMMINS",
                        "userFullName": "CUMMINS INDIA LTD",
                        "role": "ZS_HR:MANAGER",
                        "actionRole": "Retain",
                        "comments": "Critical HR operations",
                        "tCodes": "PA30, PA20",
                        "triggeredOn": "2026-01-07",
                        "reviewedOn": "2026-01-14",
                        "reviewerFullName": "Neha Verma",
                        "lockedOn": "2026-01-22"
                    }
                ]
            }

            this.createTable(aData,title);

        },
        createTable: function (aData,title) {

            this.getView().byId("dataTable").setVisible(true);
            const oTable = this.byId("dataTable");
            
            //oTable.setTitle(title);

            oTable.setVisibleRowCount(10);
            oTable.setSelectionMode("None");
            oTable.setEnableColumnReordering(true);

            oTable.removeAllColumns();

            const oModel = new sap.ui.model.json.JSONModel(aData);
            oTable.setModel(oModel, "tableModel");

            if (!aData || aData.length === 0) return;

            const aKeys = Object.keys(aData[0]);

            aKeys.forEach((key) => {

                let oTemplate;

                if (key === "actionRole") {
                    oTemplate = new sap.m.ObjectStatus({
                        text: "{tableModel>" + key + "}",
                        state: {
                            path: "tableModel>" + key,
                            formatter: function (val) {
                                return val === "Retain" ? "Success" : "Error";
                            }
                        }
                    });
                } else {
                    oTemplate = new sap.m.Text({
                        text: "{tableModel>" + key + "}"
                    });
                }

                const oColumn = new sap.ui.table.Column({
                    label: new sap.m.Label({
                        text: key.replace(/([A-Z])/g, ' $1').toUpperCase()
                    }),
                    template: oTemplate,

                    sortProperty: key,
                    filterProperty: key
                });

                oTable.addColumn(oColumn);
            });

            oTable.bindRows("tableModel>/");
        },

    });
});