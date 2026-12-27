// Fallstudien den 27 december 2026. Namn och person-id följer graf-data.js.
// LEDKONTROLL-FEM.md, LEDKONTROLL-46.md, LEDKONTROLL-ANCESTRY.md och
// BERNT-GRENAR.md dokumenterar mätningarna och luckorna i släktleden.
function dnaGrenData() {
  const names = Object.fromEntries(grafData.nodes.map(n => [n.id, n.name]));
  // Korta namn och mellanled som bara finns i de granskade förslagen.
  Object.assign(names, {
    "led:vibeke-katrin-moen_Okänt antal led": "Okänt antal led",
    "led:ml-laske-ancestry_Fortsättning oklar": "Fortsättning oklar",
    "led:susan-piercy_Fortsättning oklar": "Fortsättning oklar",
    "barbara-jensen": "Barbara Jensen",
    "bertine-baardsen": "Berntine Baardsen",
    "regine-oline-valderhaug": "Regine Oline Valderhaug",
    "led:russell-timms_Beulah I. Oleson": "Beulah I. Oleson",
    "berent-olaus-baardsen": "Bernt Olaus Baardsen",
    "led:ml-laske-ancestry_Sigurd Martin Lindseth": "Sigurd Martin Lindseth",
    "led:logan-piercy_Fortsättning oklar": "Fortsättning oklar",
    "led:andrea-haa_Marte N. K. Jakobsdatter": "Marte N. K. Jakobsdatter",
    "ml-laske-ancestry": "M. L. (Laske)",
    "jorgine-marie-valderhaugstrand": "Jörgine Marie Valderhaugstrand",
    "lill-dragnes-okand-mor": "Lills mor, namn okänt",
    "led:judy-beames-turner_Sophia Petersdatter": "Sophia Petersdatter",
    "led:andrea-haa_Privat led": "Privat led",
    "jenny-r-baardsen": "Jenny Regine Baardsen",
    "led:may-linn-nordstrand_Privat förälder": "Privat förälder",
    "led:andrea-haa_Jakob A. G. Magnussen": "Jakob A. G. Magnussen",
    "led:sissel-roaldsand_Helene Ragnhild": "Helene Ragnhild",
    "led:rf-ancestry-doris_Ralph C. Fivelstad": "Ralph C. Fivelstad",
    "led:susan-piercy_Hazel Irene Remmem": "Hazel Irene Remmem",
    "knud-anton-martin-baardsen": "Knut Anton Martin Baardsen",
    "rf-ancestry-doris": "R. F. hos Doris",
    "led:andrea-haa_Olav Haahjem": "Olav Haahjem",
    "led:logan-piercy_Hazel Irene Remmem": "Hazel Irene Remmem",
    "johan-peder-baardsen": "Peder Johan Baardsen",
    "kristian-john-paul-kendall": "Kristian Kendall (troligen K. K.)",
    "led:rf-ancestry-maud_Rasmus J. L. Fivelstad": "Rasmus J. L. Fivelstad",
    "led:judy-beames-turner_Charles Turner": "Charles Turner",
    "karl-evald-westman-1903": "Karl Evald Westman",
    "led:lanec61_Ruth Solberg": "Ruth Solberg",
    "led:lanec61_Ole K. G. Vold": "Ole K. G. Vold",
    "led:mads-adrian-simonsen_Okänt antal led": "Okänt antal led",
    "led:rf-ancestry-maud_Ralph C. Fivelstad": "Ralph C. Fivelstad",
    "led:judy-beames-turner_Johanna Frostad": "Johanna Frostad",
    "led:russell-timms_Fortsättning oklar": "Fortsättning oklar",
    "led:rf-ancestry-doris_Rasmus J. L. Fivelstad": "Rasmus J. L. Fivelstad",
    "rf-ancestry-maud": "R. F. hos Maud",
    "led:lanec61_Louise Valbo": "Louise Valbo",
    "led:bjorn-peter-nordstrand_Privat förälder": "Privat förälder",
    "odd-olgar-giske|kare-elias-giske": "Odd Olgar Giske eller Kåre Elias Giske",
    "knut-ingolf-giske|elias-kare-giske": "Knut Ingolf Giske eller Elias Kåre Giske"
  });
  const obs = {
    "andrea-haa": [["Doris 19 · Maud 10 cM", "Ancestry · ThruLines"]],
    "anna-emelie-dragnes-eik": [["Maud 33,4 cM", "MyHeritage"]],
    "anne-berit-svino": [["Doris 37,5 cM", "MyHeritage"]],
    "asbjorg-oline-giske": [["Doris 37,6 cM", "MyHeritage"]],
    "audun-kvalsvik": [["Maud 108,4 cM", "MyHeritage"]],
    "barbara-jensen": [["Doris 135 · Maud 175 cM", "Ancestry"]],
    "bjorn-peter-nordstrand": [["Doris 37,6 cM", "MyHeritage"]],
    "chris-foster": [["Doris 17 cM", "Ancestry · ThruLines"]],
    "erik-holmebakken-nordstrand": [["Doris 56,7 cM", "MyHeritage"]],
    "jan-ove-engeseth": [["Maud 55,3 cM", "MyHeritage"]],
    "judy-beames-turner": [["Doris 12 cM", "Ancestry · ThruLines"]],
    "karianne-dyrhaug-lund": [["Doris 13,7 · Maud 14,6 cM", "MyHeritage"]],
    "karin-svino": [["Doris 31,7 cM", "MyHeritage"]],
    "kenneth-dragnes-nowak": [["Doris 40,6 · Maud 69,9 cM", "MyHeritage"]],
    "kjell-arne-giske": [["Doris 117,2 · Maud 47,8 cM", "MyHeritage"]],
    "kristian-john-paul-kendall": [["Doris 22,0 cM", "MyHeritage"], ["Doris 13 cM", "Ancestry · ThruLines"]],
    "kristin-wiig-sandnes": [["Doris 74,0 · Maud 71,1 cM", "MyHeritage"]],
    "lanec61": [["Doris 8 · Maud 28 cM", "Ancestry · ThruLines"]],
    "lill-dragnes": [["Doris 36,9 · Maud 61,0 cM", "MyHeritage"]],
    "linda-sanders": [["Doris 16 cM", "Ancestry · ThruLines"]],
    "line-giske": [["Doris 41,3 · Maud 34,9 cM", "MyHeritage"]],
    "linn-anett-dragnes": [["Doris 25,8 · Maud 50,0 cM", "MyHeritage"]],
    "logan-piercy": [["Maud 11 cM", "Ancestry"]],
    "ml-laske-ancestry": [["Maud 24 cM", "Ancestry"]],
    "mads-adrian-simonsen": [["Doris 17,9 cM", "MyHeritage"]],
    "may-linn-nordstrand": [["Maud 31,5 cM", "MyHeritage"]],
    "naomikaye": [["Doris 9 cM", "Ancestry · ThruLines"]],
    "ole-k-lied": [["Doris 58,3 cM", "MyHeritage"]],
    "peder-engeseth": [["Doris 50,0 · Maud 44,9 cM", "MyHeritage"]],
    "rf-ancestry-doris": [["Doris 10 cM", "Ancestry · ThruLines"]],
    "rf-ancestry-maud": [["Maud 10 cM", "Ancestry · ThruLines"]],
    "robert-lumsden": [["Doris 10 · Maud 23 cM", "Ancestry · ThruLines"]],
    "russell-timms": [["Maud 37 cM", "Ancestry"]],
    "silje-schild": [["Doris 12,0 · Maud 20,3 cM", "MyHeritage"]],
    "sissel-roaldsand": [["Doris 22,0 cM", "MyHeritage"]],
    "susan-piercy": [["Maud 11 cM", "Ancestry"]],
    "suzanne-dock": [["Maud 9 cM", "Ancestry · ThruLines"]],
    "tpmclaugh": [["Doris 44 · Maud 44 cM", "Ancestry"]],
    "turid-giskeodegard": [["Doris 54,7 · Maud 56,8 cM", "MyHeritage"]],
    "vibeke-katrin-moen": [["Maud 30,2 cM", "MyHeritage"]],
    "winnie-lumsden": [["Doris 14 · Maud 25 cM", "Ancestry · ThruLines"]]
  };

  // Varje väg börjar med ett barn till den gemensamma anan och slutar vid
  // matchen. Samma profil kan nås på olika avstånd beroende på kandidaten.
  const laura_berent = [
    [["laura-konstanse-baardsen", "sannolik"], ["nelly-marie-paulsen", "uppgift"], ["kjell-sandnes", "uppgift"], ["kristin-wiig-sandnes", "uppgift"]]
  ];
  const dragnes_bard = [
    [["ane-sevrine-rekdal", "belagd"], ["anna-emilie-rekdal", "belagd"], ["lill-dragnes-okand-mor", "uppgift"], ["lill-dragnes", "uppgift"], ["kenneth-dragnes-nowak", "uppgift"]],
    [["ane-sevrine-rekdal", "belagd"], ["anna-emilie-rekdal", "belagd"], ["lill-dragnes-okand-mor", "uppgift"], ["lill-dragnes", "uppgift"]],
    [["ane-sevrine-rekdal", "belagd"], ["anna-emilie-rekdal", "belagd"], ["bok-linnMormor", "uppgift"], ["bok-linnMor", "uppgift"], ["linn-anett-dragnes", "uppgift"]],
    [["ane-sevrine-rekdal", "belagd"], ["anna-emilie-rekdal", "belagd"], ["lill-dragnes-okand-mor", "uppgift"], ["lill-dragnes", "uppgift"], ["anna-emelie-dragnes-eik", "uppgift"]],
    [["ane-sevrine-rekdal", "belagd"], ["marit-andersdatter-rekdal", "belagd"], ["astrid-baardsnes-eiken", "belagd"], ["bok-siljeMor", "uppgift"], ["silje-schild", "uppgift"]],
    [["ane-sevrine-rekdal", "belagd"], ["anna-emilie-rekdal", "belagd"], ["bok-karianneFarmor", "uppgift"], ["bok-karianneFar", "uppgift"], ["karianne-dyrhaug-lund", "uppgift"]]
  ];
  const skorgen_kj = [
    [["ingelev-k-skorgen", "uppgift"], ["jakob-pedersen-ellingsgaard-vike", "uppgift"], ["karolina-jakobsdatter-vike", "uppgift"], ["jon-olsen-lied", "uppgift"], ["ole-k-lied", "uppgift"]],
    [["ingelev-k-skorgen", "uppgift"], ["bok-ingelevPedersdatter", "uppgift"], ["bok-martaJohanna", "uppgift"], ["led:russell-timms_Beulah I. Oleson", "öppen"], ["led:russell-timms_Fortsättning oklar", "öppen"], ["russell-timms", "öppen"]],
    [["ingelev-k-skorgen", "uppgift"], ["bok-ingelevPedersdatter", "uppgift"], ["bok-eline", "uppgift"], ["led:ml-laske-ancestry_Sigurd Martin Lindseth", "öppen"], ["led:ml-laske-ancestry_Fortsättning oklar", "öppen"], ["ml-laske-ancestry", "öppen"]],
    [["ingelev-k-skorgen", "uppgift"], ["bok-knud1849", "uppgift"], ["bok-ludvig", "uppgift"], ["led:logan-piercy_Hazel Irene Remmem", "öppen"], ["led:logan-piercy_Fortsättning oklar", "öppen"], ["logan-piercy", "öppen"]],
    [["ingelev-k-skorgen", "uppgift"], ["bok-knud1849", "uppgift"], ["bok-ludvig", "uppgift"], ["led:susan-piercy_Hazel Irene Remmem", "öppen"], ["led:susan-piercy_Fortsättning oklar", "öppen"], ["susan-piercy", "öppen"]]
  ];
  const giske_jp = [
    [["knut-rasmus-valderhaug", "belagd"], ["karl-herman-knutsen-giske", "belagd"], ["odd-olgar-giske|kare-elias-giske", "omstridd"], ["kjell-arne-giske", "omstridd"]],
    [["andreas-karl-severin-kvalsvik", "belagd"], ["ole-joakim-kvalsvik", "belagd"], ["osvald-sigmund-kvalsvik", "belagd"], ["audun-kvalsvik", "öppen"]],
    [["petter-jorgensson-kvalsvik", "belagd"], ["severin-johan-kvalsvik", "belagd"], ["petra-anni-kvalsvik", "belagd"], ["turid-giskeodegard", "öppen"]],
    [["knut-rasmus-valderhaug", "belagd"], ["hans-gustav-knutsen-giske", "belagd"], ["knut-ingolf-giske|elias-kare-giske", "omstridd"], ["line-giske", "omstridd"]],
    [["knut-rasmus-valderhaug", "belagd"], ["hans-gustav-knutsen-giske", "belagd"], ["signe-marie-giske", "belagd"], ["asbjorg-oline-giske", "uppgift"]],
    [["petter-jorgensson-kvalsvik", "belagd"], ["severin-johan-kvalsvik", "belagd"], ["petra-anni-kvalsvik", "belagd"], ["led:may-linn-nordstrand_Privat förälder", "öppen"], ["may-linn-nordstrand", "öppen"]],
    [["petter-jorgensson-kvalsvik", "belagd"], ["severin-johan-kvalsvik", "belagd"], ["led:vibeke-katrin-moen_Okänt antal led", "öppen"], ["vibeke-katrin-moen", "öppen"]],
    [["jorgine-marie-valderhaugstrand", "belagd"], ["carl-martin-stiansen", "öppen"], ["richard-stiansen", "öppen"], ["winnie-lumsden", "uppgift"]],
    [["jorgine-marie-valderhaugstrand", "belagd"], ["carl-martin-stiansen", "öppen"], ["richard-stiansen", "öppen"], ["winnie-lumsden", "uppgift"], ["robert-lumsden", "öppen"]],
    [["jorgine-marie-valderhaugstrand", "belagd"], ["carl-martin-stiansen", "öppen"], ["richard-stiansen", "öppen"], ["gail-rosalie-stiansen", "öppen"], ["naomikaye", "öppen"]],
    [["jorgine-marie-valderhaugstrand", "belagd"], ["carl-martin-stiansen", "öppen"], ["richard-stiansen", "öppen"], ["winnie-lumsden", "uppgift"], ["suzanne-dock", "öppen"]]
  ];
  const molnes_arne = [
    [["knud-olavus-iver-molnes", "belagd"], ["karl-bretanus-uggedal", "belagd"], ["bernt-hans-uggedal", "belagd"], ["led:bjorn-peter-nordstrand_Privat förälder", "öppen"], ["bjorn-peter-nordstrand", "öppen"], ["erik-holmebakken-nordstrand", "sannolik"]],
    [["elias-rasmus-arnesen-molnes", "belagd"], ["marthe-severine-eliasdatter-molnes", "belagd"], ["anna-nora-elida-grytten", "sannolik"], ["peder-engeseth", "belagd"], ["jan-ove-engeseth", "sannolik"]],
    [["elias-rasmus-arnesen-molnes", "belagd"], ["marthe-severine-eliasdatter-molnes", "belagd"], ["anna-nora-elida-grytten", "sannolik"], ["peder-engeseth", "belagd"]],
    [["knud-olavus-iver-molnes", "belagd"], ["karl-bretanus-uggedal", "belagd"], ["bernt-hans-uggedal", "belagd"], ["led:bjorn-peter-nordstrand_Privat förälder", "öppen"], ["bjorn-peter-nordstrand", "öppen"]],
    [["elias-rasmus-arnesen-molnes", "belagd"], ["iverine-berthine-eliasdatter-molnes", "belagd"], ["berthe-helene-olsdatter-molnes", "belagd"], ["margit-helga-molnes", "sannolik"], ["anne-berit-svino", "sannolik"]],
    [["elias-rasmus-arnesen-molnes", "belagd"], ["iverine-berthine-eliasdatter-molnes", "belagd"], ["berthe-helene-olsdatter-molnes", "belagd"], ["margit-helga-molnes", "sannolik"], ["karin-svino", "sannolik"]],
    [["elias-rasmus-arnesen-molnes", "belagd"], ["carl-johan-eliasen-molnes", "belagd"], ["elias-jakob-molnes", "sannolik"], ["led:sissel-roaldsand_Helene Ragnhild", "öppen"], ["sissel-roaldsand", "öppen"]],
    [["knud-olavus-iver-molnes", "belagd"], ["peter-lauritz-uggedal", "belagd"], ["peter-leonhard-uggedal", "belagd"], ["led:mads-adrian-simonsen_Okänt antal led", "öppen"], ["mads-adrian-simonsen", "öppen"]]
  ];
  const langeland_magnus = [
    [["lars-magnussen-langeland", "uppgift"], ["bok-gabriel", "uppgift"], ["led:lanec61_Ole K. G. Vold", "öppen"], ["led:lanec61_Louise Valbo", "öppen"], ["led:lanec61_Ruth Solberg", "öppen"], ["lanec61", "öppen"]],
    [["jacob-magnussen-langeland", "uppgift"], ["bok-magnusSkodje", "uppgift"], ["led:andrea-haa_Jakob A. G. Magnussen", "öppen"], ["led:andrea-haa_Marte N. K. Jakobsdatter", "öppen"], ["led:andrea-haa_Olav Haahjem", "öppen"], ["led:andrea-haa_Privat led", "öppen"], ["andrea-haa", "öppen"]],
    [["jacob-magnussen-langeland", "uppgift"], ["bok-nicolineSkodje", "uppgift"], ["led:judy-beames-turner_Sophia Petersdatter", "öppen"], ["led:judy-beames-turner_Johanna Frostad", "öppen"], ["led:judy-beames-turner_Charles Turner", "öppen"], ["judy-beames-turner", "öppen"]],
    [["lars-magnussen-langeland", "uppgift"], ["bok-ingebor", "uppgift"], ["bok-larsMartinus", "uppgift"], ["led:rf-ancestry-doris_Rasmus J. L. Fivelstad", "öppen"], ["led:rf-ancestry-doris_Ralph C. Fivelstad", "öppen"], ["rf-ancestry-doris", "öppen"]],
    [["lars-magnussen-langeland", "uppgift"], ["bok-ingebor", "uppgift"], ["bok-larsMartinus", "uppgift"], ["led:rf-ancestry-maud_Rasmus J. L. Fivelstad", "öppen"], ["led:rf-ancestry-maud_Ralph C. Fivelstad", "öppen"], ["rf-ancestry-maud", "öppen"]]
  ];
  const volsdal_knud = [
    [["dorthe-larine-volsdal", "uppgift"], ["severin-thomas-andreas-molnes", "uppgift"], ["nikoline-bergithe-molnes", "uppgift"], ["sigurd-harold-berg", "uppgift"], ["phyllis-v-berg", "uppgift"], ["chris-foster", "öppen"]],
    [["dorthe-larine-volsdal", "uppgift"], ["severin-thomas-andreas-molnes", "uppgift"], ["nikoline-bergithe-molnes", "uppgift"], ["sigurd-harold-berg", "uppgift"], ["phyllis-v-berg", "uppgift"], ["bok-lindaWoodrome", "öppen"], ["linda-sanders", "öppen"]]
  ];
  const barbara_berent = [
    [["bernhard-rickard-emil-baardsen", "uppgift"], ["jenny-r-baardsen", "uppgift"], ["barbara-jensen", "uppgift"]],
    [["bernhard-rickard-emil-baardsen", "uppgift"], ["jenny-r-baardsen", "uppgift"], ["barbara-jensen", "uppgift"], ["tpmclaugh", "uppgift"]],
    [["bernhard-rickard-emil-baardsen", "uppgift"], ["jenny-r-baardsen", "uppgift"], ["lynne-ann-schappert", "uppgift"], ["christine-lynne-lally-kendall", "uppgift"], ["kristian-john-paul-kendall", "uppgift"]]
  ];
  const laura_bard = [
    [["berent-olaus-baardsen", "belagd"], ["laura-konstanse-baardsen", "sannolik"], ["nelly-marie-paulsen", "uppgift"], ["kjell-sandnes", "uppgift"], ["kristin-wiig-sandnes", "uppgift"]]
  ];
  const barbara_bard = [
    [["berent-olaus-baardsen", "belagd"], ["bernhard-rickard-emil-baardsen", "uppgift"], ["jenny-r-baardsen", "uppgift"], ["barbara-jensen", "uppgift"]],
    [["berent-olaus-baardsen", "belagd"], ["bernhard-rickard-emil-baardsen", "uppgift"], ["jenny-r-baardsen", "uppgift"], ["barbara-jensen", "uppgift"], ["tpmclaugh", "uppgift"]],
    [["berent-olaus-baardsen", "belagd"], ["bernhard-rickard-emil-baardsen", "uppgift"], ["jenny-r-baardsen", "uppgift"], ["lynne-ann-schappert", "uppgift"], ["christine-lynne-lally-kendall", "uppgift"], ["kristian-john-paul-kendall", "uppgift"]]
  ];
  const barbara_jp = [
    [["regine-oline-valderhaug", "belagd"], ["bernhard-rickard-emil-baardsen", "uppgift"], ["jenny-r-baardsen", "uppgift"], ["barbara-jensen", "uppgift"]],
    [["regine-oline-valderhaug", "belagd"], ["bernhard-rickard-emil-baardsen", "uppgift"], ["jenny-r-baardsen", "uppgift"], ["barbara-jensen", "uppgift"], ["tpmclaugh", "uppgift"]],
    [["regine-oline-valderhaug", "belagd"], ["bernhard-rickard-emil-baardsen", "uppgift"], ["jenny-r-baardsen", "uppgift"], ["lynne-ann-schappert", "uppgift"], ["christine-lynne-lally-kendall", "uppgift"], ["kristian-john-paul-kendall", "uppgift"]]
  ];
  const giske_hansine = [
    [["karl-herman-knutsen-giske", "belagd"], ["odd-olgar-giske|kare-elias-giske", "omstridd"], ["kjell-arne-giske", "omstridd"]],
    [["hans-gustav-knutsen-giske", "belagd"], ["knut-ingolf-giske|elias-kare-giske", "omstridd"], ["line-giske", "omstridd"]],
    [["hans-gustav-knutsen-giske", "belagd"], ["signe-marie-giske", "belagd"], ["asbjorg-oline-giske", "uppgift"]]
  ];
  const kvalsvik_jp = [
    [["andreas-karl-severin-kvalsvik", "belagd"], ["ole-joakim-kvalsvik", "belagd"], ["osvald-sigmund-kvalsvik", "belagd"], ["audun-kvalsvik", "öppen"]],
    [["petter-jorgensson-kvalsvik", "belagd"], ["severin-johan-kvalsvik", "belagd"], ["petra-anni-kvalsvik", "belagd"], ["turid-giskeodegard", "öppen"]],
    [["petter-jorgensson-kvalsvik", "belagd"], ["severin-johan-kvalsvik", "belagd"], ["petra-anni-kvalsvik", "belagd"], ["led:may-linn-nordstrand_Privat förälder", "öppen"], ["may-linn-nordstrand", "öppen"]],
    [["petter-jorgensson-kvalsvik", "belagd"], ["severin-johan-kvalsvik", "belagd"], ["led:vibeke-katrin-moen_Okänt antal led", "öppen"], ["vibeke-katrin-moen", "öppen"]],
    [["jorgine-marie-valderhaugstrand", "belagd"], ["carl-martin-stiansen", "öppen"], ["richard-stiansen", "öppen"], ["winnie-lumsden", "uppgift"]],
    [["jorgine-marie-valderhaugstrand", "belagd"], ["carl-martin-stiansen", "öppen"], ["richard-stiansen", "öppen"], ["winnie-lumsden", "uppgift"], ["robert-lumsden", "öppen"]],
    [["jorgine-marie-valderhaugstrand", "belagd"], ["carl-martin-stiansen", "öppen"], ["richard-stiansen", "öppen"], ["gail-rosalie-stiansen", "öppen"], ["naomikaye", "öppen"]],
    [["jorgine-marie-valderhaugstrand", "belagd"], ["carl-martin-stiansen", "öppen"], ["richard-stiansen", "öppen"], ["winnie-lumsden", "uppgift"], ["suzanne-dock", "öppen"]]
  ];
  const dragnes_anders = [
    [["anna-emilie-rekdal", "belagd"], ["lill-dragnes-okand-mor", "uppgift"], ["lill-dragnes", "uppgift"], ["kenneth-dragnes-nowak", "uppgift"]],
    [["anna-emilie-rekdal", "belagd"], ["lill-dragnes-okand-mor", "uppgift"], ["lill-dragnes", "uppgift"]],
    [["anna-emilie-rekdal", "belagd"], ["bok-linnMormor", "uppgift"], ["bok-linnMor", "uppgift"], ["linn-anett-dragnes", "uppgift"]],
    [["anna-emilie-rekdal", "belagd"], ["lill-dragnes-okand-mor", "uppgift"], ["lill-dragnes", "uppgift"], ["anna-emelie-dragnes-eik", "uppgift"]],
    [["marit-andersdatter-rekdal", "belagd"], ["astrid-baardsnes-eiken", "belagd"], ["bok-siljeMor", "uppgift"], ["silje-schild", "uppgift"]],
    [["anna-emilie-rekdal", "belagd"], ["bok-karianneFarmor", "uppgift"], ["bok-karianneFar", "uppgift"], ["karianne-dyrhaug-lund", "uppgift"]]
  ];

  // Dela äldre led mellan syskonen. Kolumnerna följer Bernt, Regine och Barbara.
  const tree = (root, cand, links) => ({root, cand, links});
  const rows = [
    {title: "Karl Evald Westman", sides: [
      [
        tree(["berent-olaus-baardsen"], [[["bertine-baardsen", "belagd"], ["karl-evald-westman-1903", "belagd"]]], laura_berent),
        tree(["bard-knutsen-skorgen"], [[["berent-olaus-baardsen", "belagd"], ["bertine-baardsen", "belagd"], ["karl-evald-westman-1903", "belagd"]]], dragnes_bard),
        tree(["kj-jacobsen-skorgen"], [[["bard-knutsen-skorgen", "uppgift"], ["berent-olaus-baardsen", "belagd"], ["bertine-baardsen", "belagd"], ["karl-evald-westman-1903", "belagd"]]], skorgen_kj)
      ],
      [
        tree(["jp-paulsen-tronstad", "nille-o-arnesdatter-molnes"], [[["regine-oline-valderhaug", "belagd"], ["bertine-baardsen", "belagd"], ["karl-evald-westman-1903", "belagd"]]], giske_jp),
        tree(["arne-eriksen-valderhaug-molnes", "massi-tomasine-knutsdatter"], [[["nille-o-arnesdatter-molnes", "uppgift"], ["regine-oline-valderhaug", "belagd"], ["bertine-baardsen", "belagd"], ["karl-evald-westman-1903", "belagd"]]], molnes_arne),
        tree(["magnus-larssen-langeland", "marthe-jacobsdatter-langeland"], [[["p-langeland-tronstad", "uppgift"], ["jp-paulsen-tronstad", "uppgift"], ["regine-oline-valderhaug", "belagd"], ["bertine-baardsen", "belagd"], ["karl-evald-westman-1903", "belagd"]]], langeland_magnus),
        tree(["knud-iversen-volsdal", "synneve-michelsdatter-volsdal"], [[["massi-tomasine-knutsdatter", "uppgift"], ["nille-o-arnesdatter-molnes", "uppgift"], ["regine-oline-valderhaug", "belagd"], ["bertine-baardsen", "belagd"], ["karl-evald-westman-1903", "belagd"]]], volsdal_knud)
      ],
      [
        tree(["berent-olaus-baardsen", "regine-oline-valderhaug"], [[["bertine-baardsen", "belagd"], ["karl-evald-westman-1903", "belagd"]]], barbara_berent)
      ]
    ]},
    {title: "Knut Baardsen", sides: [
      [
        tree(["berent-olaus-baardsen"], [[["knud-anton-martin-baardsen", "uppgift"]]], laura_berent),
        tree(["bard-knutsen-skorgen"], [[["berent-olaus-baardsen", "belagd"], ["knud-anton-martin-baardsen", "uppgift"]]], dragnes_bard),
        tree(["kj-jacobsen-skorgen"], [[["bard-knutsen-skorgen", "uppgift"], ["berent-olaus-baardsen", "belagd"], ["knud-anton-martin-baardsen", "uppgift"]]], skorgen_kj)
      ],
      [
        tree(["jp-paulsen-tronstad", "nille-o-arnesdatter-molnes"], [[["regine-oline-valderhaug", "belagd"], ["knud-anton-martin-baardsen", "uppgift"]]], giske_jp),
        tree(["arne-eriksen-valderhaug-molnes", "massi-tomasine-knutsdatter"], [[["nille-o-arnesdatter-molnes", "uppgift"], ["regine-oline-valderhaug", "belagd"], ["knud-anton-martin-baardsen", "uppgift"]]], molnes_arne),
        tree(["magnus-larssen-langeland", "marthe-jacobsdatter-langeland"], [[["p-langeland-tronstad", "uppgift"], ["jp-paulsen-tronstad", "uppgift"], ["regine-oline-valderhaug", "belagd"], ["knud-anton-martin-baardsen", "uppgift"]]], langeland_magnus),
        tree(["knud-iversen-volsdal", "synneve-michelsdatter-volsdal"], [[["massi-tomasine-knutsdatter", "uppgift"], ["nille-o-arnesdatter-molnes", "uppgift"], ["regine-oline-valderhaug", "belagd"], ["knud-anton-martin-baardsen", "uppgift"]]], volsdal_knud)
      ],
      [
        tree(["berent-olaus-baardsen", "regine-oline-valderhaug"], [[["knud-anton-martin-baardsen", "uppgift"]]], barbara_berent)
      ]
    ]},
    {title: "Övriga Baardsen-bröder", sides: [
      [
        tree(["berent-olaus-baardsen"], [[["peter-knud-andreas-baardsen", "uppgift"]], [["johan-nikolai-severin-baardsen", "uppgift"]], [["johan-peder-baardsen", "uppgift"]], [["karl-severin-baardsen", "uppgift"]]], laura_berent),
        tree(["bard-knutsen-skorgen"], [[["berent-olaus-baardsen", "belagd"], ["peter-knud-andreas-baardsen", "uppgift"]], [["berent-olaus-baardsen", "belagd"], ["johan-nikolai-severin-baardsen", "uppgift"]], [["berent-olaus-baardsen", "belagd"], ["johan-peder-baardsen", "uppgift"]], [["berent-olaus-baardsen", "belagd"], ["karl-severin-baardsen", "uppgift"]]], dragnes_bard),
        tree(["kj-jacobsen-skorgen"], [[["bard-knutsen-skorgen", "uppgift"], ["berent-olaus-baardsen", "belagd"], ["peter-knud-andreas-baardsen", "uppgift"]], [["bard-knutsen-skorgen", "uppgift"], ["berent-olaus-baardsen", "belagd"], ["johan-nikolai-severin-baardsen", "uppgift"]], [["bard-knutsen-skorgen", "uppgift"], ["berent-olaus-baardsen", "belagd"], ["johan-peder-baardsen", "uppgift"]], [["bard-knutsen-skorgen", "uppgift"], ["berent-olaus-baardsen", "belagd"], ["karl-severin-baardsen", "uppgift"]]], skorgen_kj)
      ],
      [
        tree(["jp-paulsen-tronstad", "nille-o-arnesdatter-molnes"], [[["regine-oline-valderhaug", "belagd"], ["peter-knud-andreas-baardsen", "uppgift"]], [["regine-oline-valderhaug", "belagd"], ["johan-nikolai-severin-baardsen", "uppgift"]], [["regine-oline-valderhaug", "belagd"], ["johan-peder-baardsen", "uppgift"]], [["regine-oline-valderhaug", "belagd"], ["karl-severin-baardsen", "uppgift"]]], giske_jp),
        tree(["arne-eriksen-valderhaug-molnes", "massi-tomasine-knutsdatter"], [[["nille-o-arnesdatter-molnes", "uppgift"], ["regine-oline-valderhaug", "belagd"], ["peter-knud-andreas-baardsen", "uppgift"]], [["nille-o-arnesdatter-molnes", "uppgift"], ["regine-oline-valderhaug", "belagd"], ["johan-nikolai-severin-baardsen", "uppgift"]], [["nille-o-arnesdatter-molnes", "uppgift"], ["regine-oline-valderhaug", "belagd"], ["johan-peder-baardsen", "uppgift"]], [["nille-o-arnesdatter-molnes", "uppgift"], ["regine-oline-valderhaug", "belagd"], ["karl-severin-baardsen", "uppgift"]]], molnes_arne),
        tree(["magnus-larssen-langeland", "marthe-jacobsdatter-langeland"], [[["p-langeland-tronstad", "uppgift"], ["jp-paulsen-tronstad", "uppgift"], ["regine-oline-valderhaug", "belagd"], ["peter-knud-andreas-baardsen", "uppgift"]], [["p-langeland-tronstad", "uppgift"], ["jp-paulsen-tronstad", "uppgift"], ["regine-oline-valderhaug", "belagd"], ["johan-nikolai-severin-baardsen", "uppgift"]], [["p-langeland-tronstad", "uppgift"], ["jp-paulsen-tronstad", "uppgift"], ["regine-oline-valderhaug", "belagd"], ["johan-peder-baardsen", "uppgift"]], [["p-langeland-tronstad", "uppgift"], ["jp-paulsen-tronstad", "uppgift"], ["regine-oline-valderhaug", "belagd"], ["karl-severin-baardsen", "uppgift"]]], langeland_magnus),
        tree(["knud-iversen-volsdal", "synneve-michelsdatter-volsdal"], [[["massi-tomasine-knutsdatter", "uppgift"], ["nille-o-arnesdatter-molnes", "uppgift"], ["regine-oline-valderhaug", "belagd"], ["peter-knud-andreas-baardsen", "uppgift"]], [["massi-tomasine-knutsdatter", "uppgift"], ["nille-o-arnesdatter-molnes", "uppgift"], ["regine-oline-valderhaug", "belagd"], ["johan-nikolai-severin-baardsen", "uppgift"]], [["massi-tomasine-knutsdatter", "uppgift"], ["nille-o-arnesdatter-molnes", "uppgift"], ["regine-oline-valderhaug", "belagd"], ["johan-peder-baardsen", "uppgift"]], [["massi-tomasine-knutsdatter", "uppgift"], ["nille-o-arnesdatter-molnes", "uppgift"], ["regine-oline-valderhaug", "belagd"], ["karl-severin-baardsen", "uppgift"]]], volsdal_knud)
      ],
      [
        tree(["berent-olaus-baardsen", "regine-oline-valderhaug"], [[["peter-knud-andreas-baardsen", "uppgift"]], [["johan-nikolai-severin-baardsen", "uppgift"]], [["johan-peder-baardsen", "uppgift"]], [["karl-severin-baardsen", "uppgift"]]], barbara_berent)
      ]
    ]},
    {title: "Harald Øverland Olsen", sides: [
      [
        tree(["bard-knutsen-skorgen", "berthe-olsdatter"], [[["karoline-sevrine-baardsdatter", "belagd"], ["harald-overland-olsen", "belagd"]]], laura_bard),
        tree(["bard-knutsen-skorgen"], [[["karoline-sevrine-baardsdatter", "belagd"], ["harald-overland-olsen", "belagd"]]], dragnes_bard),
        tree(["kj-jacobsen-skorgen"], [[["bard-knutsen-skorgen", "uppgift"], ["karoline-sevrine-baardsdatter", "belagd"], ["harald-overland-olsen", "belagd"]]], skorgen_kj)
      ],
      [],
      [
        tree(["bard-knutsen-skorgen", "berthe-olsdatter"], [[["karoline-sevrine-baardsdatter", "belagd"], ["harald-overland-olsen", "belagd"]]], barbara_bard)
      ]
    ]},
    {title: "Kvalsvik", sides: [
      [],
      [
        tree(["jp-paulsen-tronstad", "nille-o-arnesdatter-molnes"], [[["andreas-karl-severin-kvalsvik", "belagd"], ["johan-olav-kvalsvik", "belagd"]], [["andreas-karl-severin-kvalsvik", "belagd"], ["gjert-nikolai-kvalsvik", "belagd"]], [["andreas-karl-severin-kvalsvik", "belagd"], ["ole-joakim-kvalsvik", "belagd"]], [["petter-jorgensson-kvalsvik", "belagd"], ["severin-johan-kvalsvik", "belagd"]], [["petter-jorgensson-kvalsvik", "belagd"], ["andreas-elias-kvalsvik", "belagd"]]], giske_jp),
        tree(["arne-eriksen-valderhaug-molnes", "massi-tomasine-knutsdatter"], [[["nille-o-arnesdatter-molnes", "uppgift"], ["andreas-karl-severin-kvalsvik", "belagd"], ["johan-olav-kvalsvik", "belagd"]], [["nille-o-arnesdatter-molnes", "uppgift"], ["andreas-karl-severin-kvalsvik", "belagd"], ["gjert-nikolai-kvalsvik", "belagd"]], [["nille-o-arnesdatter-molnes", "uppgift"], ["andreas-karl-severin-kvalsvik", "belagd"], ["ole-joakim-kvalsvik", "belagd"]], [["nille-o-arnesdatter-molnes", "uppgift"], ["petter-jorgensson-kvalsvik", "belagd"], ["severin-johan-kvalsvik", "belagd"]], [["nille-o-arnesdatter-molnes", "uppgift"], ["petter-jorgensson-kvalsvik", "belagd"], ["andreas-elias-kvalsvik", "belagd"]]], molnes_arne),
        tree(["magnus-larssen-langeland", "marthe-jacobsdatter-langeland"], [[["p-langeland-tronstad", "uppgift"], ["jp-paulsen-tronstad", "uppgift"], ["andreas-karl-severin-kvalsvik", "belagd"], ["johan-olav-kvalsvik", "belagd"]], [["p-langeland-tronstad", "uppgift"], ["jp-paulsen-tronstad", "uppgift"], ["andreas-karl-severin-kvalsvik", "belagd"], ["gjert-nikolai-kvalsvik", "belagd"]], [["p-langeland-tronstad", "uppgift"], ["jp-paulsen-tronstad", "uppgift"], ["andreas-karl-severin-kvalsvik", "belagd"], ["ole-joakim-kvalsvik", "belagd"]], [["p-langeland-tronstad", "uppgift"], ["jp-paulsen-tronstad", "uppgift"], ["petter-jorgensson-kvalsvik", "belagd"], ["severin-johan-kvalsvik", "belagd"]], [["p-langeland-tronstad", "uppgift"], ["jp-paulsen-tronstad", "uppgift"], ["petter-jorgensson-kvalsvik", "belagd"], ["andreas-elias-kvalsvik", "belagd"]]], langeland_magnus),
        tree(["knud-iversen-volsdal", "synneve-michelsdatter-volsdal"], [[["massi-tomasine-knutsdatter", "uppgift"], ["nille-o-arnesdatter-molnes", "uppgift"], ["andreas-karl-severin-kvalsvik", "belagd"], ["johan-olav-kvalsvik", "belagd"]], [["massi-tomasine-knutsdatter", "uppgift"], ["nille-o-arnesdatter-molnes", "uppgift"], ["andreas-karl-severin-kvalsvik", "belagd"], ["gjert-nikolai-kvalsvik", "belagd"]], [["massi-tomasine-knutsdatter", "uppgift"], ["nille-o-arnesdatter-molnes", "uppgift"], ["andreas-karl-severin-kvalsvik", "belagd"], ["ole-joakim-kvalsvik", "belagd"]], [["massi-tomasine-knutsdatter", "uppgift"], ["nille-o-arnesdatter-molnes", "uppgift"], ["petter-jorgensson-kvalsvik", "belagd"], ["severin-johan-kvalsvik", "belagd"]], [["massi-tomasine-knutsdatter", "uppgift"], ["nille-o-arnesdatter-molnes", "uppgift"], ["petter-jorgensson-kvalsvik", "belagd"], ["andreas-elias-kvalsvik", "belagd"]]], volsdal_knud)
      ],
      [
        tree(["jp-paulsen-tronstad", "nille-o-arnesdatter-molnes"], [[["andreas-karl-severin-kvalsvik", "belagd"], ["johan-olav-kvalsvik", "belagd"]], [["andreas-karl-severin-kvalsvik", "belagd"], ["gjert-nikolai-kvalsvik", "belagd"]], [["andreas-karl-severin-kvalsvik", "belagd"], ["ole-joakim-kvalsvik", "belagd"]], [["petter-jorgensson-kvalsvik", "belagd"], ["severin-johan-kvalsvik", "belagd"]], [["petter-jorgensson-kvalsvik", "belagd"], ["andreas-elias-kvalsvik", "belagd"]]], barbara_jp)
      ]
    ]},
    {title: "Giske", sides: [
      [],
      [
        tree(["hansine-henningsdatter-giske", "knut-rasmus-valderhaug"], [[["johan-peder-kornelius-giske", "belagd"]], [["hans-gustav-knutsen-giske", "belagd"]], [["karl-herman-knutsen-giske", "belagd"]]], giske_hansine),
        tree(["jp-paulsen-tronstad", "nille-o-arnesdatter-molnes"], [[["knut-rasmus-valderhaug", "belagd"], ["johan-peder-kornelius-giske", "belagd"]], [["knut-rasmus-valderhaug", "belagd"], ["hans-gustav-knutsen-giske", "belagd"]], [["knut-rasmus-valderhaug", "belagd"], ["karl-herman-knutsen-giske", "belagd"]]], kvalsvik_jp),
        tree(["arne-eriksen-valderhaug-molnes", "massi-tomasine-knutsdatter"], [[["nille-o-arnesdatter-molnes", "uppgift"], ["knut-rasmus-valderhaug", "belagd"], ["johan-peder-kornelius-giske", "belagd"]], [["nille-o-arnesdatter-molnes", "uppgift"], ["knut-rasmus-valderhaug", "belagd"], ["hans-gustav-knutsen-giske", "belagd"]], [["nille-o-arnesdatter-molnes", "uppgift"], ["knut-rasmus-valderhaug", "belagd"], ["karl-herman-knutsen-giske", "belagd"]]], molnes_arne),
        tree(["magnus-larssen-langeland", "marthe-jacobsdatter-langeland"], [[["p-langeland-tronstad", "uppgift"], ["jp-paulsen-tronstad", "uppgift"], ["knut-rasmus-valderhaug", "belagd"], ["johan-peder-kornelius-giske", "belagd"]], [["p-langeland-tronstad", "uppgift"], ["jp-paulsen-tronstad", "uppgift"], ["knut-rasmus-valderhaug", "belagd"], ["hans-gustav-knutsen-giske", "belagd"]], [["p-langeland-tronstad", "uppgift"], ["jp-paulsen-tronstad", "uppgift"], ["knut-rasmus-valderhaug", "belagd"], ["karl-herman-knutsen-giske", "belagd"]]], langeland_magnus),
        tree(["knud-iversen-volsdal", "synneve-michelsdatter-volsdal"], [[["massi-tomasine-knutsdatter", "uppgift"], ["nille-o-arnesdatter-molnes", "uppgift"], ["knut-rasmus-valderhaug", "belagd"], ["johan-peder-kornelius-giske", "belagd"]], [["massi-tomasine-knutsdatter", "uppgift"], ["nille-o-arnesdatter-molnes", "uppgift"], ["knut-rasmus-valderhaug", "belagd"], ["hans-gustav-knutsen-giske", "belagd"]], [["massi-tomasine-knutsdatter", "uppgift"], ["nille-o-arnesdatter-molnes", "uppgift"], ["knut-rasmus-valderhaug", "belagd"], ["karl-herman-knutsen-giske", "belagd"]]], volsdal_knud)
      ],
      [
        tree(["jp-paulsen-tronstad", "nille-o-arnesdatter-molnes"], [[["knut-rasmus-valderhaug", "belagd"], ["johan-peder-kornelius-giske", "belagd"]], [["knut-rasmus-valderhaug", "belagd"], ["hans-gustav-knutsen-giske", "belagd"]], [["knut-rasmus-valderhaug", "belagd"], ["karl-herman-knutsen-giske", "belagd"]]], barbara_jp)
      ]
    ]},
    {title: "Rekdal", sides: [
      [
        tree(["bard-knutsen-skorgen"], [[["ane-sevrine-rekdal", "belagd"], ["anders-andersen-rekdal-1887", "belagd"]], [["ane-sevrine-rekdal", "belagd"], ["hans-angel-teodor-rekdal", "belagd"]]], laura_bard),
        tree(["anders-andersen-rekdal", "ane-sevrine-rekdal"], [[["anders-andersen-rekdal-1887", "belagd"]], [["hans-angel-teodor-rekdal", "belagd"]]], dragnes_anders),
        tree(["kj-jacobsen-skorgen"], [[["bard-knutsen-skorgen", "uppgift"], ["ane-sevrine-rekdal", "belagd"], ["anders-andersen-rekdal-1887", "belagd"]], [["bard-knutsen-skorgen", "uppgift"], ["ane-sevrine-rekdal", "belagd"], ["hans-angel-teodor-rekdal", "belagd"]]], skorgen_kj)
      ],
      [],
      [
        tree(["bard-knutsen-skorgen"], [[["ane-sevrine-rekdal", "belagd"], ["anders-andersen-rekdal-1887", "belagd"]], [["ane-sevrine-rekdal", "belagd"], ["hans-angel-teodor-rekdal", "belagd"]]], barbara_bard)
      ]
    ]}
  ];
  return {rows, names, obs};
}
