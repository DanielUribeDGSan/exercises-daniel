import type { TrainingPlan } from './workouts';

export type Meal = {
  time: string;
  name: string;
  items: readonly string[];
  protein: number;
  calories: number;
};

export type DayPlan = {
  id: string;
  label: string;
  note: string;
  meals: readonly Meal[];
};

export type Recipe = {
  name: string;
  replaces: string;
  protein: number;
  calories: number;
  ingredients: readonly string[];
  steps: readonly string[];
};

export type NutritionPlan = {
  deadline: string;
  summary: string;
  targets: readonly { label: string; value: string }[];
  days: readonly DayPlan[];
  recipes: readonly Recipe[];
  treats: readonly { name: string; calories: string; rule: string }[];
  treatRule: string;
  tracking: readonly string[];
  finalWeek: readonly string[];
};

export const nutritionPlans: Partial<Record<TrainingPlan['slug'], NutritionPlan>> = {
  'daniel-uribe': {
    deadline: 'Playa · 19 de diciembre',
    summary:
      'Déficit moderado de 7 semanas: bajar 2–3 kg de grasa (de 66.5 a ~64 kg) sin perder músculo. Las cantidades son aproximadas; ajusta con tu peso promedio semanal.',
    targets: [
      { label: 'Calorías', value: '2,000–2,200' },
      { label: 'Proteína', value: '130–140 g' },
      { label: 'Grasas', value: '55–65 g' },
      { label: 'Pasos', value: '8,000+' },
      { label: 'Agua', value: '2.5–3 L' },
      { label: 'Sueño', value: '7–8 h' },
    ],
    days: [
      {
        id: 'normal',
        label: 'Día normal',
        note: 'Cuatro comidas con proteína en cada una.',
        meals: [
          {
            time: 'Mañana',
            name: 'Desayuno',
            items: ['3 huevos a la mexicana', '2 tortillas', '1 fruta'],
            protein: 20,
            calories: 400,
          },
          {
            time: 'Tarde',
            name: 'Comida',
            items: [
              '150–180 g de pollo cocido',
              '3–4 tortillas o 1 taza de arroz',
              'Verduras al gusto',
            ],
            protein: 50,
            calories: 650,
          },
          {
            time: 'Después de entrenar',
            name: 'Licuado',
            items: ['1 scoop de proteína', '250 ml de leche light o agua', '1 plátano'],
            protein: 30,
            calories: 300,
          },
          {
            time: 'Noche',
            name: 'Cena',
            items: ['Chilaquiles ligeros de pollo', 'o 2 huevos + tostadas de atún'],
            protein: 35,
            calories: 450,
          },
        ],
      },
      {
        id: 'sin-desayuno',
        label: 'Sin desayuno',
        note: 'No desayunar está bien si completas la proteína. Comida más grande y lleva un respaldo al trabajo.',
        meals: [
          {
            time: 'Trabajo (respaldo)',
            name: 'Algo rápido',
            items: ['Yogur griego natural', 'o 2 huevos cocidos', 'o un shaker de proteína'],
            protein: 15,
            calories: 150,
          },
          {
            time: 'Tarde',
            name: 'Comida grande',
            items: ['200 g de pollo cocido', '4 tortillas o 1 taza de arroz', 'Verduras al gusto'],
            protein: 60,
            calories: 750,
          },
          {
            time: 'Después de entrenar',
            name: 'Licuado',
            items: ['1 scoop de proteína', '250 ml de leche light', '1 plátano'],
            protein: 30,
            calories: 330,
          },
          {
            time: 'Noche',
            name: 'Cena reforzada',
            items: ['3 huevos + 100 ml de claras', '2 tortillas', 'Verduras o frijoles'],
            protein: 32,
            calories: 450,
          },
        ],
      },
    ],
    recipes: [
      {
        name: 'Chilaquiles ligeros de pollo',
        replaces: 'Chilaquiles fritos (~700 kcal)',
        protein: 38,
        calories: 450,
        ingredients: [
          '4 tortillas de maíz en triángulos',
          '120 g de pollo deshebrado',
          '1 taza de salsa verde (tomate verde, chile, cebolla, ajo)',
          '1 cda de crema light o yogur griego',
          '20 g de queso fresco',
          'Cebolla y cilantro',
        ],
        steps: [
          'Dora los triángulos en comal, horno o freidora de aire, sin aceite.',
          'Calienta la salsa, agrega los totopos y el pollo y mezcla 1 minuto.',
          'Sirve con crema, queso, cebolla y cilantro.',
        ],
      },
      {
        name: 'Quesadilla de pollo con quesillo',
        replaces: '2 quesadillas solo de quesillo (~450 kcal)',
        protein: 32,
        calories: 380,
        ingredients: [
          '2 tortillas de maíz',
          '30 g de quesillo (queso Oaxaca)',
          '80 g de pollo deshebrado',
          'Salsa al gusto',
        ],
        steps: [
          'Calienta las tortillas en el comal.',
          'Reparte el quesillo y el pollo, dobla y deja que el queso se derrita.',
          'Acompaña con salsa y pepino o jícama.',
        ],
      },
      {
        name: 'Huevos a la mexicana con claras',
        replaces: 'Desayuno o cena rápida',
        protein: 26,
        calories: 330,
        ingredients: [
          '2 huevos + 100 ml de claras',
          'Jitomate, cebolla y chile picados',
          '2 tortillas',
          'Unas gotas de aceite',
        ],
        steps: [
          'Sofríe jitomate, cebolla y chile 2 minutos.',
          'Agrega huevos y claras y revuelve a fuego medio.',
          'Sirve con tortillas calientes.',
        ],
      },
      {
        name: 'Tostadas de atún',
        replaces: 'Antojo de noche o cuando da hambre',
        protein: 30,
        calories: 350,
        ingredients: [
          '1 lata de atún en agua, escurrido',
          '3 tostadas horneadas',
          'Pepino, jitomate y cebolla picados',
          '¼ de aguacate y limón',
        ],
        steps: [
          'Mezcla el atún con las verduras, limón y sal.',
          'Sirve sobre las tostadas con aguacate y salsa.',
        ],
      },
      {
        name: 'Licuado post-entreno',
        replaces: 'Proteína sola en agua',
        protein: 33,
        calories: 330,
        ingredients: [
          '1 scoop de proteína',
          '250 ml de leche light',
          '1 plátano',
          'Canela y hielo',
        ],
        steps: ['Licúa todo y tómalo dentro de las 2 horas después de entrenar.'],
      },
    ],
    treats: [
      { name: 'Tortillas de maíz', calories: '~65 kcal c/u', rule: 'Diario, 3–4 por comida' },
      { name: 'Bolillo', calories: '~250 kcal', rule: 'De vez en cuando' },
      { name: 'Pan dulce', calories: '~350–400 kcal', rule: 'Máximo 1–2 por semana' },
      { name: 'Sabritas chicas (45 g)', calories: '~240 kcal', rule: '1–2 bolsas por semana' },
      { name: 'Nieve de agua', calories: '~120–150 kcal', rule: '1–2 bolas por semana' },
      { name: 'Nieve de leche', calories: '~250–300 kcal', rule: 'Mejor la de agua' },
    ],
    treatRule: 'Guarda ~200–250 kcal al día para antojos, o júntalas en 2 antojos por semana.',
    tracking: [
      'Pésate cada mañana en ayunas y compara el promedio semanal.',
      'Meta: bajar 0.3–0.5 kg por semana.',
      'Si no baja en 2 semanas, quita ~150 kcal; si baja más de 0.7 kg, come un poco más.',
      'Domingo: mide la cintura a la altura del ombligo.',
      'Cada 2 semanas: foto con la misma luz y pose.',
    ],
    finalWeek: [
      'Mantén sal y agua normales; no dejes de tomar agua.',
      'Evita alcohol y comida muy salada la noche anterior.',
      'El día de playa: 2–3 series de flexiones y curl antes de salir.',
    ],
  },
};
