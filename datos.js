// Contenido de "Rutina gym 4 dias.pdf", con cambios en los cuatro días. Fotos: fotos/<fotos>_1.jpg (inicio) y _2.jpg (final).
const SEMANA = [
  {
    "nombre": "Lunes",
    "titulo": "Torso A",
    "ejercicios": [
      {
        "fotos": "pectoral",
        "nombre": "Pectoral en máquina",
        "series": "3 × 10-12",
        "como": "Apoyá la espalda. Juntá los brazos adelante. Volvé despacio."
      },
      {
        "fotos": "d1e1",
        "nombre": "Press banca con mancuernas",
        "series": "3 × 8-12",
        "como": "Apoyá los pies. Empujá hacia arriba. Bajá con control.",
        "casa": "En el piso",
        "soloEnCasa": true
      },
      {
        "fotos": "d1e2",
        "nombre": "Jalón al pecho",
        "series": "3 × 8-12",
        "como": "Llevá la barra al pecho. No la lleves detrás de la nuca."
      },
      {
        "fotos": "hombros-maquina",
        "nombre": "Press de hombros en máquina",
        "series": "2 × 8-12",
        "como": "Apoyá la espalda. Empujá hacia arriba. No arquees la espalda."
      },
      {
        "fotos": "d1e3",
        "nombre": "Press de hombros sentado",
        "series": "2 × 8-12",
        "como": "Apoyá la espalda. Empujá hacia arriba. No arquees la espalda.",
        "casa": "En silla firme",
        "soloEnCasa": true
      },
      {
        "fotos": "d1e4",
        "nombre": "Remo sentado en polea",
        "series": "2 × 10-12",
        "como": "Mantené la espalda recta. Tirá hacia el abdomen."
      },
      {
        "fotos": "d1e5",
        "nombre": "Curl de bíceps con mancuernas",
        "series": "2 × 10-12",
        "como": "Pegá los codos al cuerpo. No balancees el torso.",
        "casa": true
      },
      {
        "fotos": "d1e6",
        "nombre": "Extensión de tríceps en polea",
        "series": "2 × 10-12",
        "como": "Pegá los codos al cuerpo. Estirá los brazos hacia abajo."
      },
      {
        "fotos": "d3e2",
        "nombre": "Remo con mancuerna a una mano",
        "series": "3 × 8-12",
        "como": "Apoyate en el banco. Llevá la mancuerna hacia la cadera.",
        "casa": "Apoyado en silla firme",
        "soloEnCasa": true
      }
    ]
  },
  {
    "nombre": "Martes",
    "titulo": "Piernas A",
    "ejercicios": [
      {
        "fotos": "d2e3",
        "nombre": "Prensa de piernas",
        "series": "3 × 10-12",
        "como": "No despegues la cadera. No trabes las rodillas."
      },
      {
        "fotos": "curl-sentado",
        "nombre": "Curl femoral sentado",
        "series": "3 × 10-12",
        "como": "Apoyá la espalda. Llevá los talones hacia abajo y atrás. Volvé despacio.",
        "casa": "Puente en el piso"
      },
      {
        "fotos": "d4e4",
        "nombre": "Extensión de cuádriceps",
        "series": "2 × 10-15",
        "como": "Estirá las piernas. Bajá despacio."
      },
      {
        "fotos": "d2e6",
        "nombre": "Plancha",
        "series": "3 × 20-40 seg",
        "como": "Formá una línea recta. Apretá el abdomen.",
        "casa": true
      }
    ]
  },
  {
    "nombre": "Miércoles"
  },
  {
    "nombre": "Jueves",
    "titulo": "Torso B",
    "ejercicios": [
      {
        "fotos": "pectoral",
        "nombre": "Pectoral en máquina",
        "series": "3 × 10-12",
        "como": "Apoyá la espalda. Juntá los brazos adelante. Volvé despacio."
      },
      {
        "fotos": "d1e4",
        "nombre": "Remo sentado en polea",
        "series": "3 × 10-12",
        "como": "Mantené la espalda recta. Tirá hacia el abdomen."
      },
      {
        "fotos": "d3e2",
        "nombre": "Remo con mancuerna a una mano",
        "series": "3 × 8-12",
        "como": "Apoyate en el banco. Llevá la mancuerna hacia la cadera.",
        "casa": "Apoyado en silla firme",
        "soloEnCasa": true
      },
      {
        "fotos": "d3e3",
        "nombre": "Flexiones de brazos",
        "series": "2 × 6-15",
        "como": "Formá una línea recta. Si no llegás a 6, apoyá las rodillas.",
        "casa": true
      },
      {
        "fotos": "d3e4",
        "nombre": "Jalón con agarre neutro",
        "series": "2 × 10-12",
        "como": "Enfrentá las palmas. Llevá el agarre al pecho."
      },
      {
        "fotos": "d3e5",
        "nombre": "Elevaciones laterales",
        "series": "2 × 12-15",
        "como": "Usá poco peso. Subí hasta la altura de los hombros.",
        "casa": true
      },
      {
        "fotos": "d3e6",
        "nombre": "Face pull",
        "series": "2 × 12-15",
        "como": "Tirá la soga hacia la cara. Abrí los codos."
      }
    ]
  },
  {
    "nombre": "Viernes",
    "titulo": "Piernas B",
    "nota": "Después de las pesas: 20 minutos de bici o caminata rápida.",
    "ejercicios": [
      {
        "fotos": "d2e3",
        "nombre": "Prensa de piernas",
        "series": "3 × 10-12",
        "como": "No despegues la cadera. No trabes las rodillas."
      },
      {
        "fotos": "d4e3",
        "nombre": "Zancadas (por pierna)",
        "series": "2 × 8-10",
        "como": "Bajá la rodilla de atrás sin golpear el piso.",
        "casa": true
      },
      {
        "fotos": "curl-sentado",
        "nombre": "Curl femoral sentado",
        "series": "3 × 10-12",
        "como": "Apoyá la espalda. Llevá los talones hacia abajo y atrás. Volvé despacio.",
        "casa": "Puente en el piso"
      },
      {
        "fotos": "d4e4",
        "nombre": "Extensión de cuádriceps",
        "series": "2 × 10-15",
        "como": "Estirá las piernas. Bajá despacio."
      },
      {
        "fotos": "d2e6",
        "nombre": "Plancha",
        "series": "2 × 20-40 seg",
        "como": "Formá una línea recta. Apretá el abdomen.",
        "casa": true
      },
      {
        "fotos": "d4e6",
        "nombre": "Dead bug (por lado)",
        "series": "3 × 8",
        "como": "Pegá la cintura al piso. Estirá una pierna sin apoyarla. Alterná.",
        "casa": true
      }
    ]
  },
  {
    "nombre": "Sábado"
  },
  {
    "nombre": "Domingo"
  }
];

const REGLAS = [
  "Calentá 5 a 10 minutos.",
  "Hacé 1 o 2 series livianas antes del primer ejercicio.",
  "Hacé solo 2 series por ejercicio las primeras 2 semanas.",
  "Terminá cada serie pudiendo hacer 2 repeticiones más.",
  "Descansá 90 a 120 segundos.",
  "Completá el máximo de repeticiones en todas las series. Después subí poco peso.",
  "Mostrale al profesor cada ejercicio nuevo.",
  "Pará si sentís dolor articular o punzante. Avisá al profesor.",
  "No pruebes cargas máximas.",
  "Dormí 8 a 10 horas."
];

// Por ejercicio: [lo que más trabaja, lo que también trabaja], según free-exercise-db. Zonas: ver app.js.
const MUSCULOS = {
  "Pectoral en máquina": [["pecho"], []],
  "Press banca con mancuernas": [["pecho"], ["hombrosFrente", "triceps"]],
  "Jalón al pecho": [["dorsales"], ["espaldaMedia", "biceps", "hombrosAtras"]],
  "Press de hombros sentado": [["hombros"], ["triceps"]],
  "Remo sentado en polea": [["espaldaMedia"], ["dorsales", "biceps", "hombrosAtras"]],
  "Curl de bíceps con mancuernas": [["biceps"], ["antebrazos"]],
  "Extensión de tríceps en polea": [["triceps"], []],
  "Prensa de piernas": [["cuadriceps"], ["gluteos", "isquios", "gemelos"]],
  "Curl femoral sentado": [["isquios"], []],
  "Extensión de cuádriceps": [["cuadriceps"], []],
  "Plancha": [["abdomen"], []],
  "Press de hombros en máquina": [["hombros"], ["triceps"]],
  "Remo con mancuerna a una mano": [["espaldaMedia"], ["dorsales", "biceps", "hombrosAtras"]],
  "Flexiones de brazos": [["pecho"], ["hombrosFrente", "triceps"]],
  "Jalón con agarre neutro": [["dorsales"], ["espaldaMedia", "biceps", "hombrosAtras"]],
  "Elevaciones laterales": [["hombros"], []],
  "Face pull": [["hombrosAtras"], ["espaldaMedia"]],
  "Zancadas (por pierna)": [["cuadriceps"], ["gluteos", "isquios", "gemelos"]],
  "Dead bug (por lado)": [["abdomen"], []],
};
