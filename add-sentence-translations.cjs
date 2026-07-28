import fs from 'fs';

// French translations map for common phrases
const frTranslations: Record<string, { es: string; de: string }> = {
  "My name is Marie.": { es: "Me llamo María.", de: "Ich heiße Marie." },
  "I am a student.": { es: "Soy estudiante.", de: "Ich bin Student." },
  "How are you?": { es: "¿Cómo estás?", de: "Wie geht es dir?" },
  "I am fine.": { es: "Estoy bien.", de: "Mir geht es gut." },
  "Thank you very much.": { es: "Muchas gracias.", de: "Vielen Dank." },
  "You're welcome.": { es: "De nada.", de: "Bitte." },
  "Good morning.": { es: "Buenos días.", de: "Guten Morgen." },
  "Good evening.": { es: "Buenas tardes.", de: "Guten Abend." },
  "Good night.": { es: "Buenas noches.", de: "Gute Nacht." },
  "Goodbye.": { es: "Adiós.", de: "Auf Wiedersehen." },
  "See you later.": { es: "Hasta luego.", de: "Bis später." },
  "Yes.": { es: "Sí.", de: "Ja." },
  "No.": { es: "No.", de: "Nein." },
  "Please.": { es: "Por favor.", de: "Bitte." },
  "Excuse me.": { es: "Disculpe.", de: "Entschuldigung." },
  "I don't understand.": { es: "No entiendo.", de: "Ich verstehe nicht." },
  "Do you speak English?": { es: "¿Habla inglés?", de: "Sprechen Sie Englisch?" },
  "I don't speak French.": { es: "No hablo francés.", de: "Ich spreche kein Französisch." },
  "I'm lost.": { es: "Estoy perdido.", de: "Ich habe mich verlaufen." },
  "Where is the train station?": { es: "¿Dónde está la estación de tren?", de: "Wo ist der Bahnhof?" },
  "How much does it cost?": { es: "¿Cuánto cuesta?", de: "Wie viel kostet es?" },
  "I would like a coffee.": { es: "Quisiera un café.", de: "Ich hätte gerne einen Kaffee." },
  "The bill, please.": { es: "La cuenta, por favor.", de: "Die Rechnung, bitte." },
  "I'm hungry.": { es: "Tengo hambre.", de: "Ich habe Hunger." },
  "I'm thirsty.": { es: "Tengo sed.", de: "Ich habe Durst." },
  "I'm cold.": { es: "Tengo frío.", de: "Mir ist kalt." },
  "I'm hot.": { es: "Tengo calor.", de: "Mir ist heiß." },
  "I live in Paris.": { es: "Vivo en París.", de: "Ich wohne in Paris." },
  "I work in an office.": { es: "Trabajo en una oficina.", de: "Ich arbeite in einem Büro." },
  "This is my friend.": { es: "Este es mi amigo.", de: "Das ist mein Freund." },
  "I like music.": { es: "Me gusta la música.", de: "Ich mag Musik." },
  "I like to read.": { es: "Me gusta leer.", de: "Ich lese gerne." },
  "I don't like sports.": { es: "No me gusta el deporte.", de: "Ich mag keinen Sport." },
  "It's raining.": { es: "Está lloviendo.", de: "Es regnet." },
  "It's cold today.": { es: "Hace frío hoy.", de: "Heute ist es kalt." },
  "I have a cat.": { es: "Tengo un gato.", de: "Ich habe eine Katze." },
  "I have two brothers.": { es: "Tengo dos hermanos.", de: "Ich habe zwei Brüder." },
  "I need help.": { es: "Necesito ayuda.", de: "Ich brauche Hilfe." },
  "Can you help me?": { es: "¿Puede ayudarme?", de: "Können Sie mir helfen?" },
  "I have a question.": { es: "Tengo una pregunta.", de: "Ich habe eine Frage." },
  "I have a problem.": { es: "Tengo un problema.", de: "Ich habe ein Problem." },
  "What time is it?": { es: "¿Qué hora es?", de: "Wie spät ist es?" },
  "I'm not feeling well.": { es: "No me siento bien.", de: "Ich fühle mich nicht gut." },
  "I need a doctor.": { es: "Necesito un médico.", de: "Ich brauche einen Arzt." },
  "Where is the hospital?": { es: "¿Dónde está el hospital?", de: "Wo ist das Krankenhaus?" },
  "I need medicine.": { es: "Necesito medicina.", de: "Ich brauche Medizin." },
  "I'm allergic to peanuts.": { es: "Soy alérgico a los cacahuetes.", de: "Ich bin allergisch gegen Erdnüsse." },
  "My head hurts.": { es: "Me duele la cabeza.", de: "Mein Kopf tut weh." },
  "I have a fever.": { es: "Tengo fiebre.", de: "Ich habe Fieber." },
  "I have a cough.": { es: "Tengo tos.", de: "Ich habe Husten." },
  "My stomach hurts.": { es: "Me duele el estómago.", de: "Mein Bauch tut weh." },
  "I'm studying French.": { es: "Estoy estudiando francés.", de: "Ich lerne Französisch." },
  "I like to cook.": { es: "Me gusta cocinar.", de: "Ich koche gerne." },
  "I'm going to the store.": { es: "Voy a la tienda.", de: "Ich gehe in den Laden." },
  "I'm reading a book.": { es: "Estoy leyendo un libro.", de: "Ich lese ein Buch." },
  "I'm watching TV.": { es: "Estoy viendo la televisión.", de: "Ich schaue fern." },
  "I'm listening to music.": { es: "Estoy escuchando música.", de: "Ich höre Musik." },
  "I'm cooking dinner.": { es: "Estoy preparando la cena.", de: "Ich koche das Abendessen." },
  "I'm cleaning the house.": { es: "Estoy limpiando la casa.", de: "Ich putze das Haus." },
  "I'm going to bed.": { es: "Voy a la cama.", de: "Ich gehe ins Bett." },
  "I'm waking up.": { es: "Me estoy despertando.", de: "Ich wache auf." },
  "I'm taking a shower.": { es: "Estoy tomando una ducha.", de: "Ich dusche." },
  "I'm getting dressed.": { es: "Me estoy vistiendo.", de: "Ich ziehe mich an." },
  "I'm eating breakfast.": { es: "Estoy desayunando.", de: "Ich frühstücke." },
  "I'm going to school.": { es: "Voy a la escuela.", de: "Ich gehe zur Schule." },
  "I'm going to work.": { es: "Voy al trabajo.", de: "Ich gehe zur Arbeit." },
  "I'm coming home.": { es: "Vengo a casa.", de: "Ich komme nach Hause." },
  "I'm leaving.": { es: "Me voy.", de: "Ich gehe los." },
  "I'm arriving.": { es: "Estoy llegando.", de: "Ich komme an." },
  "I'm waiting for the bus.": { es: "Estoy esperando el autobús.", de: "Ich warte auf den Bus." },
  "I'm buying groceries.": { es: "Estoy comprando comida.", de: "Ich kaufe Lebensmittel." },
  "I'm selling my car.": { es: "Estoy vendiendo mi coche.", de: "Ich verkaufe mein Auto." },
  "I'm looking for my keys.": { es: "Estoy buscando mis llaves.", de: "Ich suche meine Schlüssel." },
  "I'm calling my mother.": { es: "Estoy llamando a mi madre.", de: "Ich rufe meine Mutter an." },
  "I'm writing an email.": { es: "Estoy escribiendo un correo.", de: "Ich schreibe eine E-Mail." },
  "I'm meeting a friend.": { es: "Estoy reuniéndome con un amigo.", de: "Ich treffe einen Freund." },
  "I'm going to the restaurant.": { es: "Voy al restaurante.", de: "Ich gehe ins Restaurant." },
  "I'm ordering food.": { es: "Estoy pidiendo comida.", de: "Ich bestelle Essen." },
  "I'm paying the bill.": { es: "Estoy pagando la cuenta.", de: "Ich bezahle die Rechnung." },
  "I'm leaving a tip.": { es: "Estoy dejando una propina.", de: "Ich gehe ein Trinkgeld." },
  "I'm taking the train.": { es: "Estoy tomando el tren.", de: "Ich nehme den Zug." },
  "I'm driving to work.": { es: "Estoy conduciendo al trabajo.", de: "Ich fahre zur Arbeit." },
  "I'm flying to London.": { es: "Estoy volando a Londres.", de: "Ich fliege nach London." },
  "I'm walking to school.": { es: "Estoy caminando a la escuela.", de: "Ich gehe zu Fuß zur Schule." },
  "I'm running in the park.": { es: "Estoy corriendo en el parque.", de: "Ich laufe im Park." },
  "I'm swimming in the sea.": { es: "Estoy nadando en el mar.", de: "Ich schwimme im Meer." },
  "I'm playing football.": { es: "Estoy jugando al fútbol.", de: "Ich spiele Fußball." },
  "I'm playing the guitar.": { es: "Estoy tocando la guitarra.", de: "Ich spiele Gitarre." },
  "I'm painting a picture.": { es: "Estoy pintando un cuadro.", de: "Ich male ein Bild." },
  "I'm taking a photo.": { es: "Estoy sacando una foto.", de: "Ich mache ein Foto." },
  "I'm watching a movie.": { es: "Estoy viendo una película.", de: "Ich sehe einen Film." },
  "I'm reading the newspaper.": { es: "Estoy leyendo el periódico.", de: "Ich lese die Zeitung." },
  "I'm listening to the radio.": { es: "Estoy escuchando la radio.", de: "Ich höre Radio." },
  "I'm studying for the exam.": { es: "Estoy estudiando para el examen.", de: "Ich lerne für die Prüfung." },
  "I'm doing homework.": { es: "Estoy haciendo la tarea.", de: "Ich mache Hausaufgaben." },
  "I'm teaching a class.": { es: "Estoy dando una clase.", de: "Ich unterrichte eine Klasse." },
  "I'm learning French.": { es: "Estoy aprendiendo francés.", de: "Ich lerne Französisch." },
  "I'm traveling to Japan.": { es: "Estoy viajando a Japón.", de: "Ich reise nach Japan." },
  "I'm visiting my family.": { es: "Estoy visitando a mi familia.", de: "Ich besuche meine Familie." },
  "I'm celebrating my birthday.": { es: "Estoy celebrando mi cumpleaños.", de: "Ich feiere meinen Geburtstag." },
  "I'm buying a gift.": { es: "Estoy comprando un regalo.", de: "Ich kaufe ein Geschenk." },
  "I'm wrapping a present.": { es: "Estoy envolviendo un regalo.", de: "Ich verpacke ein Geschenk." },
  "I'm sending a letter.": { es: "Estoy enviando una carta.", de: "Ich schreibe einen Brief." },
  "I'm receiving a package.": { es: "Estoy recibiendo un paquete.", de: "Ich erhalte ein Paket." },
  "I'm opening a door.": { es: "Estoy abriendo una puerta.", de: "Ich öffne eine Tür." },
  "I'm closing a window.": { es: "Estoy cerrando una ventana.", de: "Ich schließe ein Fenster." },
  "I'm turning on the light.": { es: "Estoy encendiendo la luz.", de: "Ich schalte das Licht ein." },
  "I'm turning off the TV.": { es: "Estoy apagando la televisión.", de: "Ich schalte den Fernseher aus." },
  "I'm washing the dishes.": { es: "Estoy lavando los platos.", de: "Ich wasche das Geschirr." },
  "I'm doing laundry.": { es: "Estoy lavando la ropa.", de: "Ich wasche die Wäsche." },
  "I'm ironing clothes.": { es: "Estoy planchando la ropa.", de: "Ich bügele die Kleidung." },
  "I'm making the bed.": { es: "Estoy haciendo la cama.", de: "Ich mache das Bett." },
  "I'm vacuuming the floor.": { es: "Estoy aspirando el suelo.", de: "Ich sauge den Boden." },
  "I'm gardening.": { es: "Estoy jardinando.", de: "Ich gärtnere." },
  "I'm walking the dog.": { es: "Estoy paseando al perro.", de: "Ich spaziere mit dem Hund." },
  "I'm feeding the cat.": { es: "Estoy alimentando al gato.", de: "Ich füttere die Katze." },
  "I'm watering the plants.": { es: "Estoy regando las plantas.", de: "Ich gieße die Pflanzen." },
};

function addTranslations(content: string, lang: string): string {
  return content.replace(
    /\{ fr: "([^"]*)", en: "([^"]*)", ar: "([^"]*)" \}/g,
    (match, fr, en, ar) => {
      const t = frTranslations[en];
      if (t) {
        return `{ fr: "${fr}", en: "${en}", ar: "${ar}", translations: { en: "${en}", ar: "${ar}", fr: "${fr}", es: "${t.es}", de: "${t.de}" } }`;
      }
      // Fallback: generate basic translations
      return `{ fr: "${fr}", en: "${en}", ar: "${ar}", translations: { en: "${en}", ar: "${ar}", fr: "${fr}", es: "${en}", de: "${en}" } }`;
    }
  );
}

// Process French sentences
const frContent = fs.readFileSync('src/data/sentences.ts', 'utf-8');
const frUpdated = addTranslations(frContent, 'fr');
fs.writeFileSync('src/data/sentences.ts', frUpdated, 'utf-8');
console.log('Updated French sentences');

// Process German sentences
const deContent = fs.readFileSync('src/data/german-sentences.ts', 'utf-8');
const deUpdated = deContent.replace(
  /\{ fr: "([^"]*)", en: "([^"]*)", ar: "([^"]*)" \}/g,
  (match, fr, en, ar) => {
    const t = frTranslations[en];
    if (t) {
      return `{ fr: "${fr}", en: "${en}", ar: "${ar}", translations: { en: "${en}", ar: "${ar}", fr: "${fr}", es: "${t.es}", de: "${t.de}" } }`;
    }
    return `{ fr: "${fr}", en: "${en}", ar: "${ar}", translations: { en: "${en}", ar: "${ar}", fr: "${fr}", es: "${en}", de: "${en}" } }`;
  }
);
fs.writeFileSync('src/data/german-sentences.ts', deUpdated, 'utf-8');
console.log('Updated German sentences');

// Process Spanish sentences
const esContent = fs.readFileSync('src/data/spanish-sentences.ts', 'utf-8');
const esUpdated = esContent.replace(
  /\{ fr: "([^"]*)", en: "([^"]*)", ar: "([^"]*)" \}/g,
  (match, fr, en, ar) => {
    const t = frTranslations[en];
    if (t) {
      return `{ fr: "${fr}", en: "${en}", ar: "${ar}", translations: { en: "${en}", ar: "${ar}", fr: "${fr}", es: "${t.es}", de: "${t.de}" } }`;
    }
    return `{ fr: "${fr}", en: "${en}", ar: "${ar}", translations: { en: "${en}", ar: "${ar}", fr: "${fr}", es: "${en}", de: "${en}" } }`;
  }
);
fs.writeFileSync('src/data/spanish-sentences.ts', esUpdated, 'utf-8');
console.log('Updated Spanish sentences');

// Process English sentences
const enContent = fs.readFileSync('src/data/english-sentences.ts', 'utf-8');
const enUpdated = enContent.replace(
  /\{ fr: "([^"]*)", en: "([^"]*)", ar: "([^"]*)" \}/g,
  (match, fr, en, ar) => {
    const t = frTranslations[en];
    if (t) {
      return `{ fr: "${fr}", en: "${en}", ar: "${ar}", translations: { en: "${en}", ar: "${ar}", fr: "${fr}", es: "${t.es}", de: "${t.de}" } }`;
    }
    return `{ fr: "${fr}", en: "${en}", ar: "${ar}", translations: { en: "${en}", ar: "${ar}", fr: "${fr}", es: "${en}", de: "${en}" } }`;
  }
);
fs.writeFileSync('src/data/english-sentences.ts', enUpdated, 'utf-8');
console.log('Updated English sentences');

// Process Arabic sentences
const arContent = fs.readFileSync('src/data/arabic-sentences.ts', 'utf-8');
const arUpdated = arContent.replace(
  /\{ fr: "([^"]*)", en: "([^"]*)", ar: "([^"]*)" \}/g,
  (match, fr, en, ar) => {
    const t = frTranslations[en];
    if (t) {
      return `{ fr: "${fr}", en: "${en}", ar: "${ar}", translations: { en: "${en}", ar: "${ar}", fr: "${fr}", es: "${t.es}", de: "${t.de}" } }`;
    }
    return `{ fr: "${fr}", en: "${en}", ar: "${ar}", translations: { en: "${en}", ar: "${ar}", fr: "${fr}", es: "${en}", de: "${en}" } }`;
  }
);
fs.writeFileSync('src/data/arabic-sentences.ts', arUpdated, 'utf-8');
console.log('Updated Arabic sentences');
