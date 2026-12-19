const PRODUCTS = [
  {
    "id": 42,
    "name": "100% Whey Double Tasty",
    "brand": "Max Titanium",
    "cat": "Whey e proteínas",
    "size": "900 g",
    "desc": "Complementa a ingestão de proteínas na alimentação.",
    "use": "Prepare a porção indicada pelo fabricante com água ou líquido compatível. Ajuste a ingestão ao seu plano alimentar.",
    "variants": [
      {
        "label": "Morango",
        "price": 150,
        "image": "assets/p2.webp"
      },
      {
        "label": "Cookies",
        "price": 160,
        "image": "assets/p42.webp"
      }
    ],
    "review": false,
    "flavored": true,
    "fixedFlavor": true
  },
  {
    "id": 17,
    "name": "100% Whey Protein",
    "brand": "Shark Pro",
    "cat": "Whey e proteínas",
    "size": "900 g",
    "desc": "Complementa a ingestão de proteínas na alimentação.",
    "use": "Prepare a porção indicada pelo fabricante com água ou líquido compatível. Ajuste a ingestão ao seu plano alimentar.",
    "variants": [
      {
        "label": "Baunilha",
        "price": 155,
        "image": "assets/p20.webp"
      }
    ],
    "review": false,
    "flavored": true,
    "fixedFlavor": true
  },
  {
    "id": 41,
    "name": "Whey 100% HD",
    "brand": "Black Skull",
    "cat": "Whey e proteínas",
    "size": "900 g",
    "desc": "Complementa a ingestão de proteínas na alimentação.",
    "use": "Prepare a porção indicada pelo fabricante com água ou líquido compatível. Ajuste a ingestão ao seu plano alimentar.",
    "variants": [
      {
        "label": "900 g",
        "price": 155,
        "image": "assets/p41.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 25,
    "name": "100% Whey",
    "brand": "Dark Lab",
    "cat": "Whey e proteínas",
    "size": "900 g",
    "desc": "Complementa a ingestão de proteínas na alimentação.",
    "use": "Prepare a porção indicada pelo fabricante com água ou líquido compatível. Ajuste a ingestão ao seu plano alimentar.",
    "variants": [
      {
        "label": "900 g",
        "price": 155,
        "image": "assets/p25.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 26,
    "name": "Whey 100% Pure",
    "brand": "Integralmédica",
    "cat": "Whey e proteínas",
    "size": "Refil",
    "desc": "Complementa a ingestão de proteínas na alimentação.",
    "use": "Prepare a porção indicada pelo fabricante com água ou líquido compatível. Ajuste a ingestão ao seu plano alimentar.",
    "variants": [
      {
        "label": "Refil",
        "price": 178,
        "image": "assets/p26.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 21,
    "name": "100% Whey Refil",
    "brand": "Max Titanium",
    "cat": "Whey e proteínas",
    "size": "Refil",
    "desc": "Complementa a ingestão de proteínas na alimentação.",
    "use": "Prepare a porção indicada pelo fabricante com água ou líquido compatível. Ajuste a ingestão ao seu plano alimentar.",
    "variants": [
      {
        "label": "Refil",
        "price": 180,
        "image": "assets/p21.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 3,
    "name": "Pure Whey 3W",
    "brand": "MK Supplements",
    "cat": "Whey e proteínas",
    "size": "900 g",
    "desc": "Mistura de proteínas indicada para complementar o consumo proteico. A arte indica WPC, WPI e WPH.",
    "use": "Prepare a porção indicada pelo fabricante com água ou líquido compatível. Ajuste a ingestão ao seu plano alimentar.",
    "variants": [
      {
        "label": "900 g",
        "price": 135,
        "image": "assets/p3.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 9,
    "name": "Isolate Protein Fuse",
    "brand": "Dark Lab",
    "cat": "Whey e proteínas",
    "size": "900 g",
    "desc": "Complementa a ingestão de proteínas na alimentação.",
    "use": "Prepare a porção indicada pelo fabricante com água ou líquido compatível. Ajuste a ingestão ao seu plano alimentar.",
    "variants": [
      {
        "label": "900 g",
        "price": 130,
        "image": "assets/p9.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 24,
    "name": "Pure Protein",
    "brand": "",
    "cat": "Whey e proteínas",
    "size": "900 g",
    "desc": "Complementa a ingestão de proteínas na alimentação.",
    "use": "Prepare a porção indicada pelo fabricante com água ou líquido compatível. Ajuste a ingestão ao seu plano alimentar.",
    "variants": [
      {
        "label": "900 g",
        "price": 120,
        "image": "assets/p24.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 35,
    "name": "Creatina",
    "brand": "Max Titanium",
    "cat": "Creatinas",
    "size": "",
    "desc": "Suplemento de creatina para complementar a alimentação de praticantes de atividade física.",
    "use": "Consuma a porção diária indicada pelo fabricante. Se em pó, misture no líquido recomendado pelo fabricante.",
    "variants": [
      {
        "label": "300 g",
        "price": 55,
        "image": "assets/p35.webp"
      },
      {
        "label": "500 g",
        "price": 70,
        "image": "assets/p36.webp"
      }
    ],
    "review": false,
    "flavored": false
  },
  {
    "id": 38,
    "name": "Creatina Hardcore",
    "brand": "Integralmédica",
    "cat": "Creatinas",
    "size": "",
    "desc": "Suplemento de creatina para complementar a alimentação de praticantes de atividade física.",
    "use": "Consuma a porção diária indicada pelo fabricante. Se em pó, misture no líquido recomendado pelo fabricante.",
    "variants": [
      {
        "label": "60 cápsulas",
        "price": 40,
        "image": "assets/p7.webp"
      },
      {
        "label": "300 g em pó",
        "price": 58,
        "image": "assets/p38.webp"
      },
      {
        "label": "Pote em pó (peso a confirmar)",
        "price": 78,
        "image": "assets/p37.webp"
      }
    ],
    "review": false,
    "flavored": false
  },
  {
    "id": 15,
    "name": "Creatina Micronizada",
    "brand": "MK Supplements",
    "cat": "Creatinas",
    "size": "60 doses",
    "desc": "Suplemento de creatina para complementar a alimentação de praticantes de atividade física.",
    "use": "Consuma a porção diária indicada pelo fabricante. Se em pó, misture no líquido recomendado pelo fabricante.",
    "variants": [
      {
        "label": "60 doses",
        "price": 50,
        "image": "assets/p15.webp"
      }
    ],
    "review": false,
    "flavored": false
  },
  {
    "id": 30,
    "name": "Hórus",
    "brand": "Max Titanium",
    "cat": "Pré-treinos",
    "size": "300 g",
    "desc": "Fórmula destinada à suplementação antes da atividade física. A arte informa presença de cafeína.",
    "use": "Use exclusivamente a porção e o horário indicados pelo fabricante; não associe a outros pré-treinos ou estimulantes sem orientação profissional.",
    "variants": [
      {
        "label": "300 g",
        "price": 80,
        "image": "assets/p30.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 0,
    "name": "Night Train",
    "brand": "Max Titanium",
    "cat": "Pré-treinos",
    "size": "300 g",
    "desc": "Pré-treino sem cafeína, conforme a arte do produto. Contém aminoácidos de acordo com a embalagem.",
    "use": "Prepare a porção conforme as instruções do fabricante e siga a orientação de uso do fabricante.",
    "variants": [
      {
        "label": "300 g",
        "price": 85,
        "image": "assets/p0.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 31,
    "name": "B.O.P.E.",
    "brand": "Black Skull",
    "cat": "Pré-treinos",
    "size": "300 g",
    "desc": "Fórmula destinada à suplementação antes da atividade física.",
    "use": "Use exclusivamente a porção e o horário indicados pelo fabricante; não associe a outros pré-treinos ou estimulantes sem orientação profissional.",
    "variants": [
      {
        "label": "300 g",
        "price": 65,
        "image": "assets/p31.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 32,
    "name": "V9 Pump",
    "brand": "Shark Pro",
    "cat": "Pré-treinos",
    "size": "300 g",
    "desc": "Fórmula destinada à suplementação antes da atividade física.",
    "use": "Use exclusivamente a porção e o horário indicados pelo fabricante; não associe a outros pré-treinos ou estimulantes sem orientação profissional.",
    "variants": [
      {
        "label": "300 g",
        "price": 100,
        "image": "assets/p32.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 33,
    "name": "Megaton",
    "brand": "",
    "cat": "Pré-treinos",
    "size": "300 g",
    "desc": "Fórmula destinada à suplementação antes da atividade física.",
    "use": "Use exclusivamente a porção e o horário indicados pelo fabricante; não associe a outros pré-treinos ou estimulantes sem orientação profissional.",
    "variants": [
      {
        "label": "300 g",
        "price": 85,
        "image": "assets/p33.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 34,
    "name": "Agent Orange",
    "brand": "New Millen",
    "cat": "Pré-treinos",
    "size": "Pote",
    "desc": "Fórmula destinada à suplementação antes da atividade física.",
    "use": "Use exclusivamente a porção e o horário indicados pelo fabricante; não associe a outros pré-treinos ou estimulantes sem orientação profissional.",
    "variants": [
      {
        "label": "Pote",
        "price": 75,
        "image": "assets/p34.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 39,
    "name": "Évora PW",
    "brand": "Darkness",
    "cat": "Pré-treinos",
    "size": "300 g",
    "desc": "Fórmula destinada à suplementação antes da atividade física.",
    "use": "Use exclusivamente a porção e o horário indicados pelo fabricante; não associe a outros pré-treinos ou estimulantes sem orientação profissional.",
    "variants": [
      {
        "label": "300 g",
        "price": 100,
        "image": "assets/p39.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 1,
    "name": "2 Hot",
    "brand": "Max Titanium",
    "cat": "Cafeína e outros",
    "size": "200 g",
    "desc": "Suplemento destinado à complementação da alimentação. Não é medicamento nem tratamento para emagrecimento.",
    "use": "Consulte a composição e siga as instruções do fabricante. Se contiver cafeína, não combine com outros estimulantes e evite próximo ao horário de dormir.",
    "variants": [
      {
        "label": "200 g",
        "price": 85,
        "image": "assets/p1.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 8,
    "name": "Dry Coffee",
    "brand": "Shark Pro",
    "cat": "Cafeína e outros",
    "size": "300 g",
    "desc": "Suplemento em pó com apresentação tipo café, para complementar a alimentação.",
    "use": "Consulte a composição e siga as instruções do fabricante. Se contiver cafeína, não combine com outros estimulantes e evite próximo ao horário de dormir.",
    "variants": [
      {
        "label": "300 g",
        "price": 90,
        "image": "assets/p8.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 22,
    "name": "Shark Dry-9",
    "brand": "Shark Pro",
    "cat": "Cafeína e outros",
    "size": "150 g",
    "desc": "Suplemento destinado à complementação da alimentação. Não é medicamento nem tratamento para emagrecimento.",
    "use": "Consulte a composição e siga as instruções do fabricante. Se contiver cafeína, não combine com outros estimulantes e evite próximo ao horário de dormir.",
    "variants": [
      {
        "label": "150 g",
        "price": 70,
        "image": "assets/p22.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 23,
    "name": "Fire Seck",
    "brand": "MK Supplements",
    "cat": "Cafeína e outros",
    "size": "150 g",
    "desc": "Suplemento destinado à complementação da alimentação. Não é medicamento nem tratamento para emagrecimento. A arte informa cafeína.",
    "use": "Consulte a composição e siga as instruções do fabricante. Se contiver cafeína, não combine com outros estimulantes e evite próximo ao horário de dormir.",
    "variants": [
      {
        "label": "150 g",
        "price": 85,
        "image": "assets/p23.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 28,
    "name": "Thermo Flame",
    "brand": "Black Skull",
    "cat": "Cafeína e outros",
    "size": "60 comprimidos",
    "desc": "Suplemento de cafeína em comprimidos, conforme a embalagem.",
    "use": "Consulte a composição e siga as instruções do fabricante. Se contiver cafeína, não combine com outros estimulantes e evite próximo ao horário de dormir.",
    "variants": [
      {
        "label": "60 comprimidos",
        "price": 35,
        "image": "assets/p28.webp"
      }
    ],
    "review": false,
    "flavored": false
  },
  {
    "id": 29,
    "name": "Adrenalin",
    "brand": "New Millen",
    "cat": "Cafeína e outros",
    "size": "60 cápsulas • 52,2 g",
    "desc": "Suplemento em cápsulas. A arte apresenta L-carnitina e cafeína.",
    "use": "Consulte a composição e siga as instruções do fabricante. Se contiver cafeína, não combine com outros estimulantes e evite próximo ao horário de dormir.",
    "variants": [
      {
        "label": "60 cápsulas • 52,2 g",
        "price": 75,
        "image": "assets/p29.webp"
      }
    ],
    "review": false,
    "flavored": false
  },
  {
    "id": 16,
    "name": "Clembuter Under",
    "brand": "Under Labz",
    "cat": "Conferência",
    "size": "250 ml",
    "desc": "Suplemento líquido conforme a arte. A composição e a regularização do produto precisam ser confirmadas antes da comercialização.",
    "use": "Não utilize antes de verificar composição, regularização e orientação profissional.",
    "variants": [
      {
        "label": "250 ml",
        "price": 85,
        "image": "assets/p16.webp"
      }
    ],
    "review": true,
    "flavored": true
  },
  {
    "id": 10,
    "name": "Mass Zero Lac",
    "brand": "MK Supplements",
    "cat": "Hipercalóricos",
    "size": "Refil",
    "desc": "Suplemento alimentar energético com carboidratos e proteínas, destinado a complementar a ingestão de energia e nutrientes.",
    "use": "Misture a porção indicada na embalagem conforme as instruções. Utilize de acordo com suas necessidades nutricionais.",
    "variants": [
      {
        "label": "Refil",
        "price": 100,
        "image": "assets/p10.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 13,
    "name": "Masstodon",
    "brand": "Black Skull",
    "cat": "Hipercalóricos",
    "size": "Refil",
    "desc": "Suplemento alimentar energético com carboidratos e proteínas, destinado a complementar a ingestão de energia e nutrientes.",
    "use": "Misture a porção indicada na embalagem conforme as instruções. Utilize de acordo com suas necessidades nutricionais.",
    "variants": [
      {
        "label": "Refil",
        "price": 110,
        "image": "assets/p13.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 14,
    "name": "Pasta de Amendoim",
    "brand": "Dr. Peanut",
    "cat": "Alimentos e barras",
    "size": "600 g",
    "desc": "Pasta de amendoim para lanches ou receitas. Contém amendoim.",
    "use": "Utilize como acompanhamento de refeições ou lanches, respeitando suas necessidades nutricionais.",
    "variants": [
      {
        "label": "600 g",
        "price": 55,
        "image": "assets/p14.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 40,
    "name": "Whey Bar",
    "brand": "Black Skull",
    "cat": "Alimentos e barras",
    "size": "12 unidades • 45 g cada",
    "desc": "Barra proteica para complementar a alimentação. O valor é referente à caixa com 12 unidades.",
    "use": "Consuma como parte da alimentação, observando porção e alergênicos.",
    "variants": [
      {
        "label": "12 unidades • 45 g cada",
        "price": 110,
        "image": "assets/p40.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 4,
    "name": "Beta Alanina",
    "brand": "Shark Pro",
    "cat": "Outros suplementos",
    "size": "150 g",
    "desc": "Suplemento de beta-alanina em pó para complementar a alimentação de praticantes de atividade física.",
    "use": "Siga a porção e a frequência da embalagem. Não combine com outros produtos que contenham beta-alanina sem orientação profissional.",
    "variants": [
      {
        "label": "150 g",
        "price": 65,
        "image": "assets/p4.webp"
      }
    ],
    "review": false,
    "flavored": false
  },
  {
    "id": 6,
    "name": "Colágeno + Ácido Hialurônico",
    "brand": "Shark Pro",
    "cat": "Outros suplementos",
    "size": "230 g",
    "desc": "Suplemento com colágeno e ácido hialurônico conforme a arte.",
    "use": "Dissolva a porção na quantidade de líquido indicada pela embalagem.",
    "variants": [
      {
        "label": "230 g",
        "price": 90,
        "image": "assets/p6.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 11,
    "name": "Maca Peruana Premium",
    "brand": "ValeMed",
    "cat": "Outros suplementos",
    "size": "100 cápsulas • 500 mg",
    "desc": "Produto em cápsulas com maca peruana. Sem alegação de efeito hormonal ou terapêutico.",
    "use": "Verifique a composição, a regularização e a orientação de uso do fabricante.",
    "variants": [
      {
        "label": "100 cápsulas • 500 mg",
        "price": 40,
        "image": "assets/p11.webp"
      }
    ],
    "review": false,
    "flavored": false
  },
  {
    "id": 12,
    "name": "Magnésio e Inositol com Melatonina",
    "brand": "MK Supplements",
    "cat": "Outros suplementos",
    "size": "35 doses",
    "desc": "Suplemento com magnésio, inositol e melatonina. Não é tratamento para insônia.",
    "use": "Somente para adultos a partir de 19 anos, conforme as instruções do fabricante. Não use durante gravidez, lactação ou atividades que exijam atenção constante. Consulte profissional se usar medicamentos.",
    "variants": [
      {
        "label": "35 doses",
        "price": 80,
        "image": "assets/p12.webp"
      }
    ],
    "review": false,
    "flavored": true
  },
  {
    "id": 18,
    "name": "Soma Pro ZMA+",
    "brand": "Iridium Labs",
    "cat": "Outros suplementos",
    "size": "60 comprimidos",
    "desc": "Suplemento de micronutrientes em comprimidos.",
    "use": "Siga as instruções do fabricante e não sobreponha suplementos de minerais sem orientação profissional.",
    "variants": [
      {
        "label": "60 comprimidos",
        "price": 65,
        "image": "assets/p18.webp"
      }
    ],
    "review": false,
    "flavored": false
  },
  {
    "id": 19,
    "name": "Tribulus Terrestris",
    "brand": "ValeMed",
    "cat": "Conferência",
    "size": "100 cápsulas • 500 mg",
    "desc": "A Anvisa informa que Tribulus terrestris industrializado é enquadrado como medicamento fitoterápico, não como suplemento alimentar. Registro e prescrição devem ser verificados.",
    "use": "Não indicado para venda como suplemento. Procure orientação médica.",
    "variants": [
      {
        "label": "100 cápsulas • 500 mg",
        "price": 40,
        "image": "assets/p19.webp"
      }
    ],
    "review": true,
    "flavored": false
  },
  {
    "id": 43,
    "name": "Ômega 3 EPA + DHA",
    "brand": "Dark Lab",
    "cat": "Outros suplementos",
    "size": "60 cápsulas",
    "desc": "Suplemento de ácidos graxos ômega-3 (EPA e DHA).",
    "use": "Siga a porção indicada pelo fabricante. Pessoas que usam medicamentos devem consultar profissional de saúde.",
    "variants": [
      {
        "label": "60 cápsulas",
        "price": 65,
        "image": "assets/p43.webp"
      }
    ],
    "review": false,
    "flavored": false
  }
];
