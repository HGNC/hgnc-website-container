export default class MockIHAG {
  constructor() {
    this.data = [
      [{
        id: "652",
        level: "-1",
        name: "Mitogen-activated protein kinase cascade",
        link: ["652"]
      }],
      [{
        id: "654",
        level: "0",
        name: "Mitogen-activated protein kinase kinase kinases",
        link: ['652']
      }],
    ];
    this.userSettings = {containerID: 'group-hag'};
    this.settings = {
      titleColor             : "#444",
      titleText              : "Horizontal acyclic graph",
      titleFontFamily        : "Tahoma,Verdana,Arial,Helvetica,sans-serif",
      titleFontSize          : "20",
      titlePosX              : "10",
      titlePosY              : "12",
      lineColor              : "#444",
      highlightColor         : "#B40000",
      subjectRectFillColor   : "#444",
      subjectRectStrokeColor : "#444",
      subjectTextColor       : "#000",
      subjectActiveOpacity   : 1,
      subjectNormOpacity     : 0.25,
      defaultRectFillColor   : "#444",
      defaultRectStrokeColor : "#444",
      defaultTextColor       : "#FFF",
      defaultActiveOpacity   : 0.25,
      defaultNormOpacity     : 1,
      minPaperX              : 924,
      minPaperY              : 1,
      layout                 : 'centric',
      targetSubjectID        : 0,
      containerID            : 'group-hag',
      paperColor             : '#F1F4F7'
    };

    this.completeCanvas = '<svgheight="164.1999969482422"version="1.1"width="924"xmlns="http://www.w3.org/2000/svg"style="overflow:hidden;position:relative;background-color:rgb(241,244,247);"viewBox="00924164.1999969482422"preserveAspectRatio="xMinYMin"><pathstyle=""fill="none"stroke="#444444"d="M249,82.1C202,82.1,202,82.1,155,82.1"></path><rectx="250"y="65.39999961853027"width="141"height="33.39999771118164"r="2"rx="2"ry="2"fill="#444444"stroke="#444444"style="fill-opacity:1;cursor:move;"fill-opacity="1"stroke-width="2"id="rec654"></rect><rectx="13"y="65.39999961853027"width="141"height="33.39999771118164"r="2"rx="2"ry="2"fill="#444444"stroke="#444444"style="fill-opacity:1;cursor:move;"fill-opacity="1"stroke-width="2"id="rec652"></rect><pathstyle=""fill="none"stroke="#444444"d="M249,82.1C202,82.1,202,82.1,155,82.1"stroke-width="1"></path><rectx="250"y="65.39999961853027"width="141"height="33.39999771118164"r="2"rx="2"ry="2"fill="#444444"stroke="#444444"style="fill-opacity:1;cursor:move;"fill-opacity="1"stroke-width="2"id="rec654"></rect><rectx="13"y="65.39999961853027"width="141"height="33.39999771118164"r="2"rx="2"ry="2"fill="#444444"stroke="#444444"style="fill-opacity:1;cursor:move;"fill-opacity="1"stroke-width="2"id="rec652"></rect><desc>CreatedwithRaphaël2.1.0</desc><defs></defs><textstyle="text-anchor:start;font:80020pxTahoma,Verdana,Arial,Helvetica,sans-serif;"x="10"y="12"text-anchor="start"font="10px"stroke="none"fill="#444444"font-size="20px"font-family="Tahoma,Verdana,Arial,Helvetica,sans-serif"font-weight="800"stroke-width="1"><tspandy="7">Horizontalacyclicgraph</tspan></text><textstyle="text-anchor:start;font:12pxLuxiSans,Helvetica,Arial,Geneva,sans-serif;cursor:move;"x="15"y="82.10000038146973"text-anchor="start"font="10px"stroke="none"fill="#ffffff"font-size="12px"font-family="LuxiSans,Helvetica,Arial,Geneva,sans-serif"id="text652"stroke-width="1"><tspandy="-3.1999988555908203">Mitogen-activatedprotein</tspan><tspandy="14.399999999999999"x="15">kinasecascade</tspan></text><textstyle="text-anchor:start;font:12pxLuxiSans,Helvetica,Arial,Geneva,sans-serif;cursor:move;"x="252"y="82.10000038146973"text-anchor="start"font="10px"stroke="none"fill="#ffffff"font-size="12px"font-family="LuxiSans,Helvetica,Arial,Geneva,sans-serif"id="text654"stroke-width="1"><tspandy="-3.1999988555908203">Mitogen-activatedprotein</tspan><tspandy="14.399999999999999"x="252">kinasekinasekinases</tspan></text><textstyle="text-anchor:start;font:12pxLuxiSans,Helvetica,Arial,Geneva,sans-serif;cursor:move;"x="15"y="82.10000038146973"text-anchor="start"font="10px"stroke="none"fill="#ffffff"font-size="12px"font-family="LuxiSans,Helvetica,Arial,Geneva,sans-serif"id="text652"stroke-width="1"><tspandy="-3.1999988555908203">Mitogen-activatedprotein</tspan><tspandy="14.399999999999999"x="15">kinasecascade</tspan></text><textstyle="text-anchor:start;font:12pxLuxiSans,Helvetica,Arial,Geneva,sans-serif;cursor:move;"x="252"y="82.10000038146973"text-anchor="start"font="10px"stroke="none"fill="#ffffff"font-size="12px"font-family="LuxiSans,Helvetica,Arial,Geneva,sans-serif"id="text654"stroke-width="1"><tspandy="-3.1999988555908203">Mitogen-activatedprotein</tspan><tspandy="14.399999999999999"x="252">kinasekinasekinases</tspan></text></svg>';
  }
}