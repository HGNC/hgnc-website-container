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
      titleColor             : '#003366',
      titleText              : 'Gene group hierarchy map',
      titleFontSize          : '19.2',
      titleFontFamily        : 'Luxi Sans,Helvetica,Arial,Geneva,sans-serif',
      lineColor              : '#444',
      highlightColor         : '#B40000',
      subjectRectFillColor   : '#EF981B',
      subjectRectStrokeColor : '#EF981B',
      subjectTextColor       : '#444',
      subjectActiveOpacity   : 0.25,
      subjectNormOpacity     : 1,
      defaultRectFillColor   : '#003366',
      defaultRectStrokeColor : '#003366',
      defaultTextColor       : '#FFF',
      defaultActiveOpacity   : 0.25,
      defaultNormOpacity     : 1,
      minPaperX              : 1,
      minPaperY              : 1,
      layout                 : 'centric',
      targetSubjectID        : 0,
      containerID            : '',
      spinnerColor           : '#003366',
      fontFamily             : 'Luxi Sans,Helvetica,Arial,Geneva,sans-serif'
    };
    this.constructorCanvas = '<svg style="overflow: hidden; position: relative; background-color: rgb(241, 244, 247);" xmlns="http://www.w3.org/2000/svg" width="562" version="1.1" height="2811"><desc>Created with Raphaël 2.1.0</desc><defs></defs><text font-weight="800" font-family="Tahoma,Verdana,Arial,Helvetica,sans-serif" font-size="20px" fill="#444444" stroke="none" font="10px &quot;Arial&quot;" text-anchor="start" y="12" x="10" style="text-anchor: start; font: 800 20px Tahoma,Verdana,Arial,Helvetica,sans-serif;"><tspan dy="7">Horizontal acyclic graph</tspan></text></svg>';

    this.completeCanvas = '<svg preserveAspectRatio="xMinYMin" viewBox="0 0 924 165.1999969482422" style="overflow: hidden; position: relative; background-color: rgb(241, 244, 247);" xmlns="http://www.w3.org/2000/svg" width="924" version="1.1" height="165.1999969482422"><path d="M250,82.6C203,82.6,203,82.6,156,82.6" stroke="#444444" fill="none" style=""></path><rect id="rec654" stroke-width="2" fill-opacity="1" style="fill-opacity: 1; cursor: move;" stroke="#444444" fill="#444444" ry="2" rx="2" r="2" height="35.39999771118164" width="142" y="64.89999961853027" x="251"></rect><rect id="rec652" stroke-width="2" fill-opacity="1" style="fill-opacity: 1; cursor: move;" stroke="#444444" fill="#444444" ry="2" rx="2" r="2" height="35.39999771118164" width="142" y="64.89999961853027" x="13"></rect><desc>Created with Raphaël 2.1.0</desc><defs></defs><text stroke-width="1" font-weight="800" font-family="Tahoma,Verdana,Arial,Helvetica,sans-serif" font-size="20px" fill="#444444" stroke="none" font="10px &quot;Arial&quot;" text-anchor="start" y="12" x="10" style="text-anchor: start; font: 800 20px Tahoma,Verdana,Arial,Helvetica,sans-serif;"><tspan dy="7">Horizontal acyclic graph</tspan></text><text stroke-width="1" id="text652" font-family="Luxi Sans,Helvetica,Arial,Geneva,sans-serif" font-size="12px" fill="#ffffff" stroke="none" font="10px &quot;Arial&quot;" text-anchor="start" y="82.60000038146973" x="15" style="text-anchor: start; font: 12px Luxi Sans,Helvetica,Arial,Geneva,sans-serif; cursor: move;"><tspan dy="-3.1999988555908203">Mitogen-activated protein</tspan><tspan x="15" dy="14.399999999999999">kinase cascade</tspan></text><text stroke-width="1" id="text654" font-family="Luxi Sans,Helvetica,Arial,Geneva,sans-serif" font-size="12px" fill="#ffffff" stroke="none" font="10px &quot;Arial&quot;" text-anchor="start" y="82.60000038146973" x="253" style="text-anchor: start; font: 12px Luxi Sans,Helvetica,Arial,Geneva,sans-serif; cursor: move;"><tspan dy="-3.1999988555908203">Mitogen-activated protein</tspan><tspan x="253" dy="14.399999999999999">kinase kinase kinases</tspan></text></svg>';

  }
}