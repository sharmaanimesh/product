sap.ui.define(["sap/ui/core/format/DateFormat", "sap/ui/core/format/NumberFormat"], function (t, e) {
	"use strict";

	return {
		oDate(sStatus) {
			if (sStatus) {
				var a = sap.ui.getCore().getConfiguration().getFormatSettings().getDatePattern("medium") || "dd.MM.YYYY";
				var r = t.getDateTimeInstance({
					pattern: a
				}).format(e);
				return r
			} else {
				return ""
			}
		}
	};
});
