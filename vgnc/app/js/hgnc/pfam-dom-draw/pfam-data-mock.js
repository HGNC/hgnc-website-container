export default class MockPfam {
  constructor() {
    this.region = {
      modelStart: 3,
      modelEnd: 264,
      colour: '#2dcf00',
      endStyle: 'curved',
      end: 1508,
      display: null,
      startStyle: 'curved',
      aliEnd: 1508,
      modelLength: 264,
      text: 'Pkinase',
      href: '/group/PF00069',
      type: 'pfama',
      metadata: {
        scoreName: 'e-value',
        score: '7.4e-63',
        description: 'Protein kinase domain',
        end: 1508,
        accession: 'PF00069',
        database: 'pfam',
        identifier: 'Pkinase',
        aliEnd: 1508,
        type: 'Domain',
        aliStart: 1245,
        start: 1243
      },
      aliStart: 1245,
      start: 1243
    };
    this.paper = {
      newPaper: '<svg height="43" version="1.1" width="398" xmlns="http://www.w3.org/2000/svg" style="overflow: hidden; position: relative; top: -0.399902px;" viewBox="0 0 398 43" preserveAspectRatio="xMidYMid meet"><desc>Created with Raphaël 2.1.0</desc><defs></defs><rect x="10" y="18" width="378" height="5" r="2.5" rx="2.5" ry="2.5" fill="#808080" stroke="none" style="" id="line"></rect><text style="text-anchor: middle; font: 10px &quot;Arial&quot;; cursor: pointer;" x="42" y="2" text-anchor="middle" font="10px &quot;Arial&quot;" stroke="none" fill="#000000" font-size="10px" class="MAP3K1-text"><tspan dy="3.5">Gene: MAP3K1,</tspan></text><text style="text-anchor: middle; font: 10px &quot;Arial&quot;; cursor: pointer;" x="117" y="2" text-anchor="middle" font="10px &quot;Arial&quot;" stroke="none" fill="#000000" font-size="10px" id="Q13233-text"><tspan dy="3.5">UniProt: Q13233</tspan></text><text style="text-anchor: middle; font: 10px &quot;Arial&quot;;" x="353" y="36" text-anchor="middle" font="10px &quot;Arial&quot;" stroke="none" fill="#000000" font-size="10px"><tspan dy="3.5">756 amino acids</tspan></text></svg>',
      dom:      '<svg height="43" version="1.1" width="398" xmlns="http://www.w3.org/2000/svg" style="overflow: hidden; position: relative; top: -0.399902px;" viewBox="0 0 398 43" preserveAspectRatio="xMidYMid meet"><desc>Created with Raphaël 2.1.0</desc><defs><linearGradient id="34690-_ffffff-_2dcf00:50-_ffffff" x1="0" y1="1" x2="6.123233995736766e-17" y2="0" gradientTransform="matrix(1,0,0,1,0,0)"><stop offset="0%" stop-color="#ffffff"></stop><stop offset="50%" stop-color="#2dcf00"></stop><stop offset="100%" stop-color="#ffffff"></stop></linearGradient></defs><rect x="10" y="18" width="378" height="5" r="2.5" rx="2.5" ry="2.5" fill="#808080" stroke="none" style="" id="line"></rect><text style="text-anchor: middle; font: 10px &quot;Arial&quot;; cursor: pointer;" x="42" y="2" text-anchor="middle" font="10px &quot;Arial&quot;" stroke="none" fill="#000000" font-size="10px" class="MAP3K1-text"><tspan dy="3.5">Gene: MAP3K1,</tspan></text><text style="text-anchor: middle; font: 10px &quot;Arial&quot;; cursor: pointer;" x="117" y="2" text-anchor="middle" font="10px &quot;Arial&quot;" stroke="none" fill="#000000" font-size="10px" id="Q13233-text"><tspan dy="3.5">UniProt: Q13233</tspan></text><text style="text-anchor: middle; font: 10px &quot;Arial&quot;;" x="353" y="36" text-anchor="middle" font="10px &quot;Arial&quot;" stroke="none" fill="#000000" font-size="10px"><tspan dy="3.5">756 amino acids</tspan></text><rect x="630" y="10.5" width="133" height="20" r="10" rx="10" ry="10" fill="url(#34690-_ffffff-_2dcf00:50-_ffffff)" stroke="#2dcf00" style="opacity: 1; fill-opacity: 1; cursor: pointer;" opacity="1" fill-opacity="1" id="dom0-0"></rect><text style="text-anchor: middle; font: 10px &quot;Arial&quot;; cursor: pointer;" x="696" y="20" text-anchor="middle" font="10px &quot;Arial&quot;" stroke="none" fill="#000000" font-size="10px" id="dom0-0text"><tspan dy="3.5">Pkinase</tspan></text></svg>'
    };
    this.result = [{
      "length": 1512,
      "regions": [{
        "modelStart": 3,
        "modelEnd": 264,
        "colour": "#2dcf00",
        "endStyle": "curved",
        "end": 1508,
        "display": null,
        "startStyle": "curved",
        "aliEnd": 1508,
        "modelLength": 264,
        "text": "Pkinase",
        "href": "/group/PF00069",
        "type": "pfama",
        "metadata": {
          "scoreName": "e-value",
          "score": "7.4e-63",
          "description": "Protein kinase domain",
          "end": 1508,
          "accession": "PF00069",
          "database": "pfam",
          "identifier": "Pkinase",
          "aliEnd": 1508,
          "type": "Domain",
          "aliStart": 1245,
          "start": 1243
        },
        "aliStart": 1245,
        "start": 1243
      }],
      "markups": [{
        "lineColour": "#333333",
        "colour": "#e469fe",
        "display": null,
        "residue": "D",
        "headStyle": "diamond",
        "v_align": "top",
        "type": "UniProt predicted active site",
        "metadata": {
          "database": "UniProt",
          "description": "D UniProt predicted active site:Proton acceptor. {ECO:0000255|PROSITE- ProRule:PRU00159, ECO:0000255|PROSITE- ProRule:PRU10027}",
          "start": 1369
        },
        "start": 1369
      }, {
        "lineColour": "#333333",
        "colour": "#e469fe",
        "display": null,
        "residue": "R",
        "headStyle": "diamond",
        "v_align": "top",
        "type": "Pfam predicted active site",
        "metadata": {
          "database": "pfam",
          "description": "R Pfam predicted active site:Similarity to Q9R1L5",
          "start": 1368
        },
        "start": 1368
      }, {
        "lineColour": "#333333",
        "colour": "#e469fe",
        "display": null,
        "residue": "D",
        "headStyle": "diamond",
        "v_align": "top",
        "type": "Pfam predicted active site",
        "metadata": {
          "database": "pfam",
          "description": "D Pfam predicted active site:Similarity to Q16539",
          "start": 1388
        },
        "start": 1388
      }],
      "metadata": {
        "database": "uniprot",
        "identifier": "M3K1_HUMAN",
        "organism": "Homo sapiens (Human)",
        "description": "Mitogen-activated protein kinase kinase kinase 1 EC=2.7.11.25",
        "taxid": "9606",
        "accession": "Q13233"
      },
      "motifs": [{
        "colour": "#cccccc",
        "type": "disorder",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 1,
          "end": 305
        },
        "start": 260,
        "end": 305,
        "display": null
      }, {
        "colour": "#00ffff",
        "type": "disorder",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 422,
          "end": 434
        },
        "start": 434,
        "end": 434,
        "display": false
      }, {
        "colour": "#cccccc",
        "type": "disorder",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 511,
          "end": 532
        },
        "start": 526,
        "end": 532,
        "display": null
      }, {
        "colour": "#cccccc",
        "type": "disorder",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 534,
          "end": 537
        },
        "start": 534,
        "end": 537,
        "display": null
      }, {
        "colour": "#cccccc",
        "type": "disorder",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 539,
          "end": 541
        },
        "start": 539,
        "end": 541,
        "display": null
      }, {
        "colour": "#00ffff",
        "type": "disorder",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 602,
          "end": 623
        },
        "start": 602,
        "end": 623,
        "display": false
      }, {
        "colour": "#cccccc",
        "type": "disorder",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 888,
          "end": 892
        },
        "start": 888,
        "end": 892,
        "display": null
      }, {
        "colour": "#cccccc",
        "type": "disorder",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 895,
          "end": 908
        },
        "start": 895,
        "end": 908,
        "display": null
      }, {
        "colour": "#cccccc",
        "type": "disorder",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 927,
          "end": 1015
        },
        "start": 999,
        "end": 1015,
        "display": null
      }, {
        "colour": "#cccccc",
        "type": "disorder",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 1020,
          "end": 1021
        },
        "start": 1020,
        "end": 1021,
        "display": null
      }, {
        "colour": "#cccccc",
        "type": "disorder",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 1023,
          "end": 1034
        },
        "start": 1023,
        "end": 1034,
        "display": null
      }, {
        "colour": "#cccccc",
        "type": "disorder",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 1036,
          "end": 1085
        },
        "start": 1036,
        "end": 1085,
        "display": null
      }, {
        "colour": "#cccccc",
        "type": "disorder",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 1106,
          "end": 1110
        },
        "start": 1106,
        "end": 1110,
        "display": null
      }, {
        "colour": "#cccccc",
        "type": "disorder",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 1116,
          "end": 1120
        },
        "start": 1116,
        "end": 1120,
        "display": null
      }, {
        "colour": "#cccccc",
        "type": "disorder",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 1123,
          "end": 1125
        },
        "start": 1123,
        "end": 1125,
        "display": null
      }, {
        "colour": "#cccccc",
        "type": "disorder",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 1130,
          "end": 1144
        },
        "start": 1130,
        "end": 1144,
        "display": null
      }, {
        "colour": "#cccccc",
        "type": "disorder",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 1146,
          "end": 1185
        },
        "start": 1146,
        "end": 1177,
        "display": null
      }, {
        "colour": "#00ffff",
        "type": "disorder",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 1188,
          "end": 1192
        },
        "start": 1188,
        "end": 1192,
        "display": false
      }, {
        "colour": "#cccccc",
        "type": "disorder",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 1202,
          "end": 1205
        },
        "start": 1202,
        "end": 1205,
        "display": null
      }, {
        "colour": "#cccccc",
        "type": "disorder",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 1215,
          "end": 1239
        },
        "start": 1215,
        "end": 1239,
        "display": null
      }, {
        "colour": "#00ffff",
        "type": "disorder",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 1288,
          "end": 1289
        },
        "start": 1288,
        "end": 1289,
        "display": false
      }, {
        "colour": "#86bcff",
        "type": "low_complexity",
        "metadata": {
          "database": "segmasker",
          "type": "low_complexity",
          "start": 1,
          "end": 12
        },
        "start": 1,
        "end": 12,
        "display": null
      }, {
        "colour": "#86bcff",
        "type": "low_complexity",
        "metadata": {
          "database": "segmasker",
          "type": "low_complexity",
          "start": 22,
          "end": 54
        },
        "start": 22,
        "end": 54,
        "display": null
      }, {
        "colour": "#86bcff",
        "type": "low_complexity",
        "metadata": {
          "database": "segmasker",
          "type": "low_complexity",
          "start": 80,
          "end": 98
        },
        "start": 80,
        "end": 98,
        "display": null
      }, {
        "colour": "#86bcff",
        "type": "low_complexity",
        "metadata": {
          "database": "segmasker",
          "type": "low_complexity",
          "start": 128,
          "end": 144
        },
        "start": 128,
        "end": 144,
        "display": null
      }, {
        "colour": "#86bcff",
        "type": "low_complexity",
        "metadata": {
          "database": "segmasker",
          "type": "low_complexity",
          "start": 147,
          "end": 159
        },
        "start": 147,
        "end": 159,
        "display": null
      }, {
        "colour": "#86bcff",
        "type": "low_complexity",
        "metadata": {
          "database": "segmasker",
          "type": "low_complexity",
          "start": 209,
          "end": 218
        },
        "start": 209,
        "end": 218,
        "display": null
      }, {
        "colour": "#86bcff",
        "type": "low_complexity",
        "metadata": {
          "database": "segmasker",
          "type": "low_complexity",
          "start": 244,
          "end": 259
        },
        "start": 244,
        "end": 259,
        "display": null
      }, {
        "colour": "#86bcff",
        "type": "low_complexity",
        "metadata": {
          "database": "segmasker",
          "type": "low_complexity",
          "start": 412,
          "end": 433
        },
        "start": 412,
        "end": 433,
        "display": null
      }, {
        "colour": "#86bcff",
        "type": "low_complexity",
        "metadata": {
          "database": "segmasker",
          "type": "low_complexity",
          "start": 518,
          "end": 525
        },
        "start": 518,
        "end": 525,
        "display": null
      }, {
        "colour": "#86bcff",
        "type": "low_complexity",
        "metadata": {
          "database": "segmasker",
          "type": "low_complexity",
          "start": 599,
          "end": 628
        },
        "start": 599,
        "end": 628,
        "display": null
      }, {
        "colour": "#86bcff",
        "type": "low_complexity",
        "metadata": {
          "database": "segmasker",
          "type": "low_complexity",
          "start": 753,
          "end": 765
        },
        "start": 753,
        "end": 765,
        "display": null
      }, {
        "colour": "#86bcff",
        "type": "low_complexity",
        "metadata": {
          "database": "segmasker",
          "type": "low_complexity",
          "start": 857,
          "end": 868
        },
        "start": 857,
        "end": 868,
        "display": null
      }, {
        "colour": "#86bcff",
        "type": "low_complexity",
        "metadata": {
          "database": "segmasker",
          "type": "low_complexity",
          "start": 938,
          "end": 948
        },
        "start": 938,
        "end": 948,
        "display": null
      }, {
        "colour": "#86bcff",
        "type": "low_complexity",
        "metadata": {
          "database": "segmasker",
          "type": "low_complexity",
          "start": 980,
          "end": 998
        },
        "start": 980,
        "end": 998,
        "display": null
      }, {
        "colour": "#86bcff",
        "type": "low_complexity",
        "metadata": {
          "database": "segmasker",
          "type": "low_complexity",
          "start": 1178,
          "end": 1196
        },
        "start": 1178,
        "end": 1196,
        "display": null
      }, {
        "colour": "#00ffff",
        "type": "low_complexity",
        "metadata": {
          "database": "segmasker",
          "type": "low_complexity",
          "start": 1282,
          "end": 1293
        },
        "start": 1282,
        "end": 1293,
        "display": false
      }, {
        "colour": "#00ffff",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 1,
          "end": 305
        },
        "type": "disorder",
        "display": false,
        "end": 0,
        "start": 1
      }, {
        "colour": "#cccccc",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 1,
          "end": 305
        },
        "type": "disorder",
        "display": null,
        "end": 21,
        "start": 13
      }, {
        "colour": "#cccccc",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 1,
          "end": 305
        },
        "type": "disorder",
        "display": null,
        "end": 79,
        "start": 55
      }, {
        "colour": "#cccccc",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 1,
          "end": 305
        },
        "type": "disorder",
        "display": null,
        "end": 127,
        "start": 99
      }, {
        "colour": "#cccccc",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 1,
          "end": 305
        },
        "type": "disorder",
        "display": null,
        "end": 146,
        "start": 145
      }, {
        "colour": "#cccccc",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 1,
          "end": 305
        },
        "type": "disorder",
        "display": null,
        "end": 208,
        "start": 160
      }, {
        "colour": "#cccccc",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 1,
          "end": 305
        },
        "type": "disorder",
        "display": null,
        "end": 243,
        "start": 219
      }, {
        "colour": "#cccccc",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 511,
          "end": 532
        },
        "type": "disorder",
        "display": null,
        "end": 517,
        "start": 511
      }, {
        "colour": "#cccccc",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 927,
          "end": 1015
        },
        "type": "disorder",
        "display": null,
        "end": 937,
        "start": 927
      }, {
        "colour": "#cccccc",
        "metadata": {
          "database": "IUPred",
          "type": "disorder",
          "start": 927,
          "end": 1015
        },
        "type": "disorder",
        "display": null,
        "end": 979,
        "start": 949
      }]
    }];
  }
}