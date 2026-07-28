import type { LanguagePhonics } from "./phonics-rules";

export const SPANISH_PHONICS: LanguagePhonics = {
  lang: "spanish",
  rules: [
    { combo: "ll",   pronunciation: "/ʎ/ or /ʝ/", description: "Like 'y' in 'yes'", carrierWord: "calle" },
    { combo: "rr",   pronunciation: "/rː/",       description: "Trilled 'rr'", carrierWord: "perro" },
    { combo: "ñ",    pronunciation: "/ɲ/",        description: "Like French 'gn'", carrierWord: "año" },
    { combo: "ch",   pronunciation: "/tʃ/",       description: "Like English 'ch'", carrierWord: "leche" },
    { combo: "gu",   pronunciation: "/ɡ/",        description: "Hard 'g' before e/i", carrierWord: "guerra" },
    { combo: "qu",   pronunciation: "/k/",        description: "Hard 'k' before e/i", carrierWord: "que" },
    { combo: "ce",   pronunciation: "/θ/ or /s/", description: "Th sound (Spain) or s (Latin America)", carrierWord: "cerveza" },
    { combo: "ci",   pronunciation: "/θ/ or /s/", description: "Same as 'ce'", carrierWord: "cinco" },
    { combo: "ge",   pronunciation: "/x/",        description: "Guttural 'h'", carrierWord: "gente" },
    { combo: "gi",   pronunciation: "/x/",        description: "Same as 'ge'", carrierWord: "giro" },
    { combo: "j",    pronunciation: "/x/",        description: "Guttural 'h'", carrierWord: "jugar" },
    { combo: "h",    pronunciation: "silent",     description: "Never pronounced", carrierWord: "hola" },
  ],
  examples: [
    // ll
    { text: "calle",        combo: "ll", comboStart: 2, comboEnd: 4, minLevel: "A1" },
    { text: "llamar",       combo: "ll", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "llover",       combo: "ll", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "silla",        combo: "ll", comboStart: 2, comboEnd: 4, minLevel: "A1" },
    { text: "ella",         combo: "ll", comboStart: 1, comboEnd: 3, minLevel: "A1" },
    { text: "lluvia",       combo: "ll", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "llave",        combo: "ll", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "diente",       combo: "ll", comboStart: 3, comboEnd: 5, minLevel: "A2" },
    { text: "suelo",        combo: "ll", comboStart: 2, comboEnd: 4, minLevel: "A2" },
    { text: "valla",        combo: "ll", comboStart: 2, comboEnd: 4, minLevel: "A2" },
    { text: "cuello",       combo: "ll", comboStart: 2, comboEnd: 4, minLevel: "A2" },
    { text: "arrollo",      combo: "ll", comboStart: 3, comboEnd: 5, minLevel: "B1" },
    { text: "cenicienta",   combo: "ll", comboStart: 7, comboEnd: 9, minLevel: "A2" },
    // rr
    { text: "perro",        combo: "rr", comboStart: 1, comboEnd: 3, minLevel: "A1" },
    { text: "carro",        combo: "rr", comboStart: 1, comboEnd: 3, minLevel: "A1" },
    { text: "arriba",       combo: "rr", comboStart: 1, comboEnd: 3, minLevel: "A1" },
    { text: "correr",       combo: "rr", comboStart: 2, comboEnd: 4, minLevel: "A1" },
    { text: "tierra",       combo: "rr", comboStart: 3, comboEnd: 5, minLevel: "A1" },
    { text: "puerta",       combo: "rr", comboStart: 3, comboEnd: 5, minLevel: "A1" },
    { text: "correo",       combo: "rr", comboStart: 2, comboEnd: 4, minLevel: "A2" },
    { text: "error",        combo: "rr", comboStart: 3, comboEnd: 5, minLevel: "A2" },
    { text: "torre",        combo: "rr", comboStart: 2, comboEnd: 4, minLevel: "A2" },
    { text: "guerra",       combo: "rr", comboStart: 3, comboEnd: 5, minLevel: "A1" },
    { text: "cerro",        combo: "rr", comboStart: 2, comboEnd: 4, minLevel: "A2" },
    // ñ
    { text: "año",          combo: "ñ", comboStart: 1, comboEnd: 2, minLevel: "A1" },
    { text: "niño",         combo: "ñ", comboStart: 2, comboEnd: 3, minLevel: "A1" },
    { text: "señor",        combo: "ñ", comboStart: 2, comboEnd: 3, minLevel: "A1" },
    { text: "mañana",       combo: "ñ", comboStart: 2, comboEnd: 3, minLevel: "A1" },
    { text: "español",      combo: "ñ", comboStart: 3, comboEnd: 4, minLevel: "A1" },
    { text: "compañero",    combo: "ñ", comboStart: 5, comboEnd: 6, minLevel: "A2" },
    { text: "leña",         combo: "ñ", comboStart: 2, comboEnd: 3, minLevel: "A2" },
    { text: "piña",         combo: "ñ", comboStart: 2, comboEnd: 3, minLevel: "A2" },
    { text: "otoño",        combo: "ñ", comboStart: 3, comboEnd: 4, minLevel: "A2" },
    { text: "ñame",         combo: "ñ", comboStart: 0, comboEnd: 1, minLevel: "B1" },
    { text: "montaña",      combo: "ñ", comboStart: 4, comboEnd: 5, minLevel: "A2" },
    { text: "sueño",        combo: "ñ", comboStart: 3, comboEnd: 4, minLevel: "A2" },
    { text: "cariño",       combo: "ñ", comboStart: 4, comboEnd: 5, minLevel: "A2" },
    { text: "niñez",        combo: "ñ", comboStart: 2, comboEnd: 3, minLevel: "B1" },
    { text: "bañar",        combo: "ñ", comboStart: 2, comboEnd: 3, minLevel: "A2" },
    { text: "dañar",        combo: "ñ", comboStart: 2, comboEnd: 3, minLevel: "A2" },
    // ch
    { text: "choche",       combo: "ch", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "leche",        combo: "ch", comboStart: 2, comboEnd: 4, minLevel: "A1" },
    { text: "muchacho",     combo: "ch", comboStart: 2, comboEnd: 4, minLevel: "A1" },
    { text: "ocho",         combo: "ch", comboStart: 1, comboEnd: 3, minLevel: "A1" },
    { text: "chico",        combo: "ch", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "noche",        combo: "ch", comboStart: 2, comboEnd: 4, minLevel: "A1" },
    { text: "muchacha",     combo: "ch", comboStart: 2, comboEnd: 4, minLevel: "A1" },
    { text: "chocolate",    combo: "ch", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "chofer",       combo: "ch", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "archipiélago", combo: "ch", comboStart: 2, comboEnd: 4, minLevel: "B2" },
    { text: "cheque",       combo: "ch", comboStart: 0, comboEnd: 2, minLevel: "B1" },
    { text: "chiste",       combo: "ch", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "trucha",       combo: "ch", comboStart: 2, comboEnd: 4, minLevel: "B1" },
    // gu
    { text: "guerra",       combo: "gu", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "guapo",        combo: "gu", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "guitarra",     combo: "gu", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "guía",         combo: "gu", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "guante",       combo: "gu", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "guardar",      combo: "gu", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "gustar",       combo: "gu", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "averiguar",    combo: "gu", comboStart: 5, comboEnd: 7, minLevel: "B2" },
    { text: "paraguas",     combo: "gu", comboStart: 3, comboEnd: 5, minLevel: "B1" },
    { text: "langüe",       combo: "gu", comboStart: 2, comboEnd: 4, minLevel: "B2" },
    { text: "antiguo",      combo: "gu", comboStart: 3, comboEnd: 5, minLevel: "A2" },
    // qu
    { text: "que",          combo: "qu", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "quien",        combo: "qu", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "queso",        combo: "qu", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "quitar",       combo: "qu", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "quién",        combo: "qu", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "quizás",       combo: "qu", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "quedar",       combo: "qu", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "querer",       combo: "qu", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "quota",        combo: "qu", comboStart: 0, comboEnd: 2, minLevel: "B1" },
    { text: "química",      combo: "qu", comboStart: 0, comboEnd: 2, minLevel: "B2" },
    { text: "quince",       combo: "qu", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "quieto",       combo: "qu", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    // ce
    { text: "cerveza",      combo: "ce", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "cena",         combo: "ce", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "cuento",       combo: "ce", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "ceja",         combo: "ce", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "ocio",         combo: "ce", comboStart: 1, comboEnd: 3, minLevel: "B1" },
    { text: "lección",      combo: "ce", comboStart: 3, comboEnd: 5, minLevel: "A2" },
    { text: "naciente",     combo: "ce", comboStart: 1, comboEnd: 3, minLevel: "B1" },
    { text: "receta",       combo: "ce", comboStart: 1, comboEnd: 3, minLevel: "A1" },
    { text: "centro",       combo: "ce", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "aceite",       combo: "ce", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "acceso",       combo: "ce", comboStart: 1, comboEnd: 3, minLevel: "B1" },
    { text: "decente",      combo: "ce", comboStart: 2, comboEnd: 4, minLevel: "B2" },
    // ci
    { text: "cinco",        combo: "ci", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "ciudad",       combo: "ci", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "cine",         combo: "ci", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "ciento",       combo: "ci", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "circular",     combo: "ci", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "anuncio",      combo: "ci", comboStart: 2, comboEnd: 4, minLevel: "A2" },
    { text: "principio",    combo: "ci", comboStart: 4, comboEnd: 6, minLevel: "A2" },
    { text: "oficina",      combo: "ci", comboStart: 2, comboEnd: 4, minLevel: "A1" },
    { text: "recibir",      combo: "ci", comboStart: 2, comboEnd: 4, minLevel: "A2" },
    { text: "ciencia",      combo: "ci", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "especial",     combo: "ci", comboStart: 2, comboEnd: 4, minLevel: "A2" },
    { text: "artificio",    combo: "ci", comboStart: 4, comboEnd: 6, minLevel: "B2" },
    { text: "distancia",    combo: "ci", comboStart: 3, comboEnd: 5, minLevel: "A2" },
    { text: "silencio",     combo: "ci", comboStart: 3, comboEnd: 5, minLevel: "A2" },
    // ge
    { text: "gente",        combo: "ge", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "general",      combo: "ge", comboStart: 0, comboEnd: 2, minLevel: "A1" },
    { text: "gerente",      combo: "ge", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "generar",      combo: "ge", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "vegetal",      combo: "ge", comboStart: 1, comboEnd: 3, minLevel: "B1" },
    { text: "inteligencia", combo: "ge", comboStart: 7, comboEnd: 9, minLevel: "B1" },
    { text: "agente",       combo: "ge", comboStart: 1, comboEnd: 3, minLevel: "A2" },
    { text: "energía",      combo: "ge", comboStart: 2, comboEnd: 4, minLevel: "A2" },
    { text: "región",       combo: "ge", comboStart: 2, comboEnd: 4, minLevel: "A2" },
    { text: "pequeño",      combo: "ge", comboStart: 3, comboEnd: 5, minLevel: "A1" },
    { text: "elegante",     combo: "ge", comboStart: 2, comboEnd: 4, minLevel: "A2" },
    { text: "consejo",      combo: "ge", comboStart: 3, comboEnd: 5, minLevel: "B1" },
    // gi
    { text: "giro",         combo: "gi", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "girar",        combo: "gi", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "gigante",      combo: "gi", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "agilidad",     combo: "gi", comboStart: 1, comboEnd: 3, minLevel: "B1" },
    { text: "gimnasio",     combo: "gi", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "código",       combo: "gi", comboStart: 2, comboEnd: 4, minLevel: "B1" },
    { text: "logística",    combo: "gi", comboStart: 2, comboEnd: 4, minLevel: "B2" },
    { text: "origen",       combo: "gi", comboStart: 2, comboEnd: 4, minLevel: "A2" },
    { text: "gigantesco",   combo: "gi", comboStart: 0, comboEnd: 2, minLevel: "B1" },
    // j
    { text: "jugar",        combo: "j", comboStart: 0, comboEnd: 1, minLevel: "A1" },
    { text: "jardín",       combo: "j", comboStart: 0, comboEnd: 1, minLevel: "A1" },
    { text: "bajo",         combo: "j", comboStart: 2, comboEnd: 3, minLevel: "A1" },
    { text: "reloj",        combo: "j", comboStart: 4, comboEnd: 5, minLevel: "A2" },
    { text: "joven",        combo: "j", comboStart: 0, comboEnd: 1, minLevel: "A1" },
    { text: "junto",        combo: "j", comboStart: 0, comboEnd: 1, minLevel: "A2" },
    { text: "mayor",        combo: "j", comboStart: 2, comboEnd: 3, minLevel: "A2" },
    { text: "ojalá",        combo: "j", comboStart: 1, comboEnd: 2, minLevel: "A2" },
    { text: "viaje",        combo: "j", comboStart: 2, comboEnd: 3, minLevel: "A2" },
    { text: "proyecto",     combo: "j", comboStart: 4, comboEnd: 5, minLevel: "B1" },
    { text: "mujer",        combo: "j", comboStart: 2, comboEnd: 3, minLevel: "A1" },
    { text: "mejor",        combo: "j", comboStart: 2, comboEnd: 3, minLevel: "A1" },
    // h (silent)
    { text: "hola",         combo: "h", comboStart: 0, comboEnd: 1, minLevel: "A1" },
    { text: "hacer",        combo: "h", comboStart: 0, comboEnd: 1, minLevel: "A1" },
    { text: "ahora",        combo: "h", comboStart: 1, comboEnd: 2, minLevel: "A1" },
    { text: "hijo",         combo: "h", comboStart: 0, comboEnd: 1, minLevel: "A1" },
    { text: "hablar",       combo: "h", comboStart: 0, comboEnd: 1, minLevel: "A1" },
    { text: "harina",       combo: "h", comboStart: 0, comboEnd: 1, minLevel: "A2" },
    { text: "helado",       combo: "h", comboStart: 0, comboEnd: 1, minLevel: "A1" },
    { text: "hermano",      combo: "h", comboStart: 0, comboEnd: 1, minLevel: "A1" },
    { text: "hogar",        combo: "h", comboStart: 0, comboEnd: 1, minLevel: "A2" },
    { text: "huevo",        combo: "h", comboStart: 0, comboEnd: 1, minLevel: "A1" },
    { text: "hospital",     combo: "h", comboStart: 0, comboEnd: 1, minLevel: "A1" },
    { text: "humilde",      combo: "h", comboStart: 0, comboEnd: 1, minLevel: "B1" },
    { text: "huérfano",     combo: "h", comboStart: 0, comboEnd: 1, minLevel: "B1" },
    { text: "huir",         combo: "h", comboStart: 0, comboEnd: 1, minLevel: "B1" },
    { text: "hambre",       combo: "h", comboStart: 0, comboEnd: 1, minLevel: "A1" },

    // ll (5 new)
    { text: "pollo",        combo: "ll", comboStart: 2, comboEnd: 4, minLevel: "A2" },
    { text: "medalla",      combo: "ll", comboStart: 3, comboEnd: 5, minLevel: "A2" },
    { text: "brillo",       combo: "ll", comboStart: 3, comboEnd: 5, minLevel: "B1" },
    { text: "sillon",       combo: "ll", comboStart: 2, comboEnd: 4, minLevel: "B1" },
    { text: "caballero",    combo: "ll", comboStart: 4, comboEnd: 6, minLevel: "B2" },

    // rr (5 new)
    { text: "mirar",        combo: "rr", comboStart: 2, comboEnd: 4, minLevel: "A2" },
    { text: "cerro",        combo: "rr", comboStart: 2, comboEnd: 4, minLevel: "A2" },
    { text: "parroquia",    combo: "rr", comboStart: 2, comboEnd: 4, minLevel: "B1" },
    { text: "arruga",       combo: "rr", comboStart: 1, comboEnd: 3, minLevel: "B1" },
    { text: "correría",     combo: "rr", comboStart: 2, comboEnd: 4, minLevel: "B2" },

    // ñ (5 new)
    { text: "pañuelo",      combo: "ñ", comboStart: 2, comboEnd: 3, minLevel: "A2" },
    { text: "puñalada",     combo: "ñ", comboStart: 2, comboEnd: 3, minLevel: "B1" },
    { text: "jalapeño",     combo: "ñ", comboStart: 4, comboEnd: 5, minLevel: "B1" },
    { text: "enseñanza",    combo: "ñ", comboStart: 3, comboEnd: 4, minLevel: "B1" },
    { text: "compañía",     combo: "ñ", comboStart: 5, comboEnd: 6, minLevel: "B2" },

    // ch (5 new)
    { text: "chispa",       combo: "ch", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "chiste",       combo: "ch", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "trucha",       combo: "ch", comboStart: 2, comboEnd: 4, minLevel: "B1" },
    { text: "machete",      combo: "ch", comboStart: 2, comboEnd: 4, minLevel: "B1" },
    { text: "archipiélago", combo: "ch", comboStart: 2, comboEnd: 4, minLevel: "B2" },

    // gu (5 new)
    { text: "guapo",        combo: "gu", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "guía",         combo: "gu", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "guardar",      combo: "gu", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "paraguas",     combo: "gu", comboStart: 3, comboEnd: 5, minLevel: "B1" },
    { text: "antiguo",      combo: "gu", comboStart: 3, comboEnd: 5, minLevel: "A2" },

    // qu (5 new)
    { text: "quedar",       combo: "qu", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "quieto",       combo: "qu", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "quota",        combo: "qu", comboStart: 0, comboEnd: 2, minLevel: "B1" },
    { text: "química",      combo: "qu", comboStart: 0, comboEnd: 2, minLevel: "B2" },
    { text: "quilato",      combo: "qu", comboStart: 0, comboEnd: 2, minLevel: "B2" },

    // ce (5 new)
    { text: "ceja",         combo: "ce", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "ocio",         combo: "ce", comboStart: 1, comboEnd: 3, minLevel: "B1" },
    { text: "lección",      combo: "ce", comboStart: 3, comboEnd: 5, minLevel: "A2" },
    { text: "acceso",       combo: "ce", comboStart: 1, comboEnd: 3, minLevel: "B1" },
    { text: "decente",      combo: "ce", comboStart: 2, comboEnd: 4, minLevel: "B2" },

    // ci (5 new)
    { text: "circular",     combo: "ci", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "anuncio",      combo: "ci", comboStart: 2, comboEnd: 4, minLevel: "A2" },
    { text: "principio",    combo: "ci", comboStart: 4, comboEnd: 6, minLevel: "A2" },
    { text: "ciencia",      combo: "ci", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "artificio",    combo: "ci", comboStart: 4, comboEnd: 6, minLevel: "B2" },

    // ge (5 new)
    { text: "gerente",      combo: "ge", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "generar",      combo: "ge", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "vegetal",      combo: "ge", comboStart: 1, comboEnd: 3, minLevel: "B1" },
    { text: "agente",       combo: "ge", comboStart: 1, comboEnd: 3, minLevel: "A2" },
    { text: "elegante",     combo: "ge", comboStart: 2, comboEnd: 4, minLevel: "A2" },

    // gi (5 new)
    { text: "girar",        combo: "gi", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "gigante",      combo: "gi", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "agilidad",     combo: "gi", comboStart: 1, comboEnd: 3, minLevel: "B1" },
    { text: "gimnasio",     combo: "gi", comboStart: 0, comboEnd: 2, minLevel: "A2" },
    { text: "logística",    combo: "gi", comboStart: 2, comboEnd: 4, minLevel: "B2" },

    // j (5 new)
    { text: "joven",        combo: "j", comboStart: 0, comboEnd: 1, minLevel: "A1" },
    { text: "junto",        combo: "j", comboStart: 0, comboEnd: 1, minLevel: "A2" },
    { text: "viaje",        combo: "j", comboStart: 2, comboEnd: 3, minLevel: "A2" },
    { text: "proyecto",     combo: "j", comboStart: 4, comboEnd: 5, minLevel: "B1" },
    { text: "mayor",        combo: "j", comboStart: 2, comboEnd: 3, minLevel: "A2" },

    // h (5 new)
    { text: "hablar",       combo: "h", comboStart: 0, comboEnd: 1, minLevel: "A1" },
    { text: "helado",       combo: "h", comboStart: 0, comboEnd: 1, minLevel: "A1" },
    { text: "hermano",      combo: "h", comboStart: 0, comboEnd: 1, minLevel: "A1" },
    { text: "hogar",        combo: "h", comboStart: 0, comboEnd: 1, minLevel: "A2" },
    { text: "hospital",     combo: "h", comboStart: 0, comboEnd: 1, minLevel: "A1" },

    // NEW B1 examples
    // ll
    { text: "medialuna",    combo: "ll", comboStart: 3, comboEnd: 5, minLevel: "B1" },
    { text: "callejón",     combo: "ll", comboStart: 2, comboEnd: 4, minLevel: "B1" },
    // rr
    { text: "guerrero",     combo: "rr", comboStart: 3, comboEnd: 5, minLevel: "B1" },
    { text: "terremoto",    combo: "rr", comboStart: 3, comboEnd: 5, minLevel: "B1" },
    // ñ
    { text: "baño",         combo: "ñ", comboStart: 2, comboEnd: 3, minLevel: "B1" },
    // ch
    { text: "marcha",       combo: "ch", comboStart: 2, comboEnd: 4, minLevel: "B1" },
    { text: "flecha",       combo: "ch", comboStart: 3, comboEnd: 5, minLevel: "B1" },
    // gu
    { text: "guardia",      combo: "gu", comboStart: 0, comboEnd: 2, minLevel: "B1" },
    // qu
    { text: "querer",       combo: "qu", comboStart: 0, comboEnd: 2, minLevel: "B1" },
    // ce
    { text: "cerveza",      combo: "ce", comboStart: 0, comboEnd: 2, minLevel: "B1" },
    // ci
    { text: "ciento",       combo: "ci", comboStart: 0, comboEnd: 2, minLevel: "B1" },
    // ge
    { text: "inteligencia", combo: "ge", comboStart: 7, comboEnd: 9, minLevel: "B1" },
    // gi
    { text: "girar",        combo: "gi", comboStart: 0, comboEnd: 2, minLevel: "B1" },
    // j
    { text: "mayor",        combo: "j", comboStart: 2, comboEnd: 3, minLevel: "B1" },
    { text: "reloj",        combo: "j", comboStart: 4, comboEnd: 5, minLevel: "B1" },
    // h
    { text: "hablar",       combo: "h", comboStart: 0, comboEnd: 1, minLevel: "B1" },
    { text: "hogar",        combo: "h", comboStart: 0, comboEnd: 1, minLevel: "B1" },

    // NEW B2 examples
    // ll
    { text: "caballito",    combo: "ll", comboStart: 4, comboEnd: 6, minLevel: "B2" },
    { text: "muelle",       combo: "ll", comboStart: 2, comboEnd: 4, minLevel: "B2" },
    // rr
    { text: "carretera",    combo: "rr", comboStart: 2, comboEnd: 4, minLevel: "B2" },
    // ñ
    { text: "español",      combo: "ñ", comboStart: 3, comboEnd: 4, minLevel: "B2" },
    // ch
    { text: "chofer",       combo: "ch", comboStart: 0, comboEnd: 2, minLevel: "B2" },
    { text: "lechuga",      combo: "ch", comboStart: 2, comboEnd: 4, minLevel: "B2" },
    // gu
    { text: "trabalenguas", combo: "gu", comboStart: 8, comboEnd: 10, minLevel: "B2" },
    // qu
    { text: "quijote",      combo: "qu", comboStart: 0, comboEnd: 2, minLevel: "B2" },
    { text: "quinientos",   combo: "qu", comboStart: 0, comboEnd: 2, minLevel: "B2" },
    // ce
    { text: "decente",      combo: "ce", comboStart: 2, comboEnd: 4, minLevel: "B2" },
    // ci
    { text: "especial",     combo: "ci", comboStart: 2, comboEnd: 4, minLevel: "B2" },
    { text: "artificio",    combo: "ci", comboStart: 4, comboEnd: 6, minLevel: "B2" },
    // ge
    { text: "consejo",      combo: "ge", comboStart: 3, comboEnd: 5, minLevel: "B2" },
    { text: "elegante",     combo: "ge", comboStart: 2, comboEnd: 4, minLevel: "B2" },
    // gi
    { text: "gigantesco",   combo: "gi", comboStart: 0, comboEnd: 2, minLevel: "B2" },
    { text: "logística",    combo: "gi", comboStart: 2, comboEnd: 4, minLevel: "B2" },
    // j
    { text: "proyecto",     combo: "j", comboStart: 4, comboEnd: 5, minLevel: "B2" },
    // h
    { text: "huérfano",     combo: "h", comboStart: 0, comboEnd: 1, minLevel: "B2" },
    { text: "huir",         combo: "h", comboStart: 0, comboEnd: 1, minLevel: "B2" },
  ],
};
