sap.ui.define(["sap/ui/core/format/DateFormat", "sap/ui/core/format/NumberFormat"], function (DateFormat, NumberFormat) {
	"use strict";

	return {
		oDate(sStatus) {
			if (sStatus) {
				var a = "dd-MM-YYYY";
				var r = DateFormat.getDateTimeInstance({
					pattern: a
				}).format(sStatus);
				return r
			} else {
				return ""
			}
		},
		oPrice(e) {
			if (e > 20) {
				return "Success"
			} else {
				return "Error"
			}
		}
	};
});
