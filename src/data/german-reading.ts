import { ReadingText } from "./reading";

const A1_TEXTS: ReadingText[] = [
  {
    title: "Meine Familie",
    text: "Meine Familie ist klein. Mein Vater heißt Thomas und meine Mutter heißt Maria. Ich habe einen Bruder, er heißt Lukas, und eine Schwester, sie heißt Anna. Mein Vater arbeitet in einem Büro und meine Mutter ist Lehrerin. Am Wochenende gehen wir oft in den Park. Mein Bruder spielt gern Fußball und meine Schwester liest gern. Wir haben einen Hund, er heißt Max. Er ist sehr nett.",
    translation: "My family is small. My father's name is Thomas and my mother's name is Maria. I have a brother, his name is Lukas, and a sister, her name is Anna. My father works in an office and my mother is a teacher. On the weekend, we often go to the park. My brother likes to play football and my sister likes to read. We have a dog, his name is Max. He is very friendly.",
    arTranslation: "عائلتي صغيرة. أبي اسمه توماس وأمي اسمها ماريا. لدي أخ اسمه لوكاس وأخت اسمها آنا. أبي يعمل في مكتب وأمي معلمة. في عطلة الأسبوع نذهب غالباً إلى الحديقة. أخي يحب لعب كرة القدم وأختي تحب القراءة. لدينا كلب اسمه ماكس. هو لطيف جداً.",
  },
  {
    title: "Mein Tag",
    text: "Ich stehe um sieben Uhr auf. Ich dusche und ziehe mich an. Um acht Uhr frühstücke ich mit meiner Familie. Dann fahre ich mit dem Bus zur Arbeit. Ich arbeite von neun bis fünf Uhr. Mittags esse ich in der Kantine. Am Nachmittag arbeite ich weiter. Um sechs Uhr bin ich zu Hause. Abends sehe ich fern und lese ein Buch. Um zehn Uhr gehe ich ins Bett.",
    translation: "I get up at seven o'clock. I shower and get dressed. At eight o'clock I have breakfast with my family. Then I take the bus to work. I work from nine to five. At noon I eat in the cafeteria. In the afternoon I continue working. At six o'clock I am home. In the evening I watch TV and read a book. At ten o'clock I go to bed.",
    arTranslation: "أستيقظ في السابعة. أستحم وأرتدي ملابسي. في الثامنة أتناول فطوري مع عائلتي. ثم آخذ الحافلة إلى العمل. أعمل من التاسعة حتى الخامسة. في الظهر آكل في قاعة الطعام. في بعد الظهر أستمر في العمل. في السادسة أكون في البيت. في المساء أشاهد التلفاز وأقرأ كتاباً. في العاشرة أنام.",
  },
  {
    title: "Mein Frühstück",
    text: "Ich frühstücke jeden Tag um acht Uhr. Ich esse ein Brötchen mit Butter und Marmelade. Dazu trinke ich ein Glas Milch oder Kaffee. Manchmal esse ich auch ein Ei und ein Stück Käse. Meine Schwester isst nur ein Müsli mit Joghurt. Mein Vater trinkt immer Kaffee. Er sagt, ohne Kaffee kann er nicht arbeiten. Das Frühstück ist das wichtigste Essen des Tages.",
    translation: "I have breakfast every day at eight o'clock. I eat a roll with butter and jam. With it I drink a glass of milk or coffee. Sometimes I also eat an egg and a piece of cheese. My sister only eats muesli with yogurt. My father always drinks coffee. He says without coffee he cannot work. Breakfast is the most important meal of the day.",
    arTranslation: "أتناول فطوري كل يوم في الثامنة. آكل قطعة خبز بالزبدة والمرملاد. معها أشرب كوباً من الحليب أو القهوة. أحياناً آكل أيضاً بيضة وقطعة جبن. أختي تأكل حبوب الصباح مع الزبادي. أبي يشرب القهوة دائماً. يقول إنه بدون قهوة لا يمكنه العمل. الفطور هو أهم وجبة في اليوم.",
  },
  {
    title: "Das Wetter",
    text: "Heute ist das Wetter sehr schön. Die Sonne scheint und der Himmel ist blau. Es ist warm, etwa einundzwanzig Grad. Gestern hat es geregnet und es war kalt. Morgen wird es vielleicht auch sonnig. Im Sommer ist es heiß und trocken. Im Winter schneit es oft und es ist sehr kalt. Ich mag den Herbst, weil die Farben der Blätter so schön sind.",
    translation: "Today the weather is very nice. The sun is shining and the sky is blue. It is warm, about twenty-one degrees. Yesterday it rained and it was cold. Tomorrow it might be sunny too. In summer it is hot and dry. In winter it often snows and it is very cold. I like autumn because the colors of the leaves are so beautiful.",
    arTranslation: "الطقس اليوم جميل جداً. الشمس مشرقة والسماء زرقاء. الجو دافئ، حوالي واحد وعشرين درجة. أمس كان المطر يهطل وكان الجو بارداً. غداً قد يكون مشمساً أيضاً. في الصيف يكون الجو حاراً وجافاً. في الشتاء كثيراً ما تتساقط الثلوج ويكون الجو بارداً جداً. أحب الخريف لأن ألوان الأوراق جميلة جداً.",
  },
  {
    title: "Mein Zuhause",
    text: "Mein Haus hat vier Räume. Es gibt eine Küche, ein Wohnzimmer, zwei Schlafzimmer und ein Badezimmer. Im Wohnzimmer steht ein Sofa, ein Tisch und ein Fernseher. In meinem Schlafzimmer habe ich ein Bett, einen Nachttisch und einen Schrank. Die Küche ist groß. Wir essen in der Küche. Ich liebe mein Zuhause, weil es ruhig und gemütlich ist.",
    translation: "My house has four rooms. There is a kitchen, a living room, two bedrooms, and a bathroom. In the living room there is a sofa, a table, and a television. In my bedroom I have a bed, a nightstand, and a wardrobe. The kitchen is big. We eat in the kitchen. I love my home because it is quiet and cozy.",
    arTranslation: "بيتي يتكون من أربع غرف. هناك مطبخ وغرفة معيشة وغرفتي نوم وحمام. في غرفة المعيشة أريكة وطاولة وتلفاز. في غرفتي سرير وطاولة جانبية وخزانة. المطبخ كبير. نأكل في المطبخ. أحب منزلي لأنه هادئ ومريح.",
  },
];

const A2_TEXTS: ReadingText[] = [
  {
    title: "Im Restaurant",
    text: "Gestern Abend bin ich mit Freunden in ein Restaurant gegangen. Das Restaurant war sehr gemütlich und die Bedienung war freundlich. Ich habe die Speisekarte angeschaut und mich für einen Salat und ein Schnitzel entschieden. Mein Freund hat Pizza bestellt und meine Freundin eine Pasta. Das Essen war sehr lecker. Wir haben auch einen Wein dazu getrunken. Die Rechnung hat vierzig Euro gekostet. Wir haben einen wunderschönen Abend verbracht.",
    translation: "Yesterday evening I went to a restaurant with friends. The restaurant was very cozy and the service was friendly. I looked at the menu and decided on a salad and a schnitzel. My friend ordered pizza and my friend ordered pasta. The food was very delicious. We also drank wine with it. The bill cost forty euros. We had a wonderful evening.",
    arTranslation: "أمس المساء ذهبت إلى مطعم مع أصدقاء. كان المطعم مريحاً والخدمة ودودة. نظرت في القائمة وقررت أن آخذ سلطة وشنيتسل. صديقي طلب بيتزا وصديقتا طلبتا معكرونة. الطعام كان لذيذة جداً. شربنا أيضاً النبيذ معها. الفاتورة كلفت أربعين يورو. قضينا أمسية رائعة.",
  },
  {
    title: "Auf dem Markt",
    text: "Jeden Samstagmorgen gehe ich auf den Markt in meinem Viertel. Die Verkäufer kommen früh, um ihre Stände aufzubauen. Man findet dort Obst, Gemüse, Käse, Brot und Blumen. Ich spreche gern mit den Händlern, sie sind immer sehr nett. Ich kaufe lieber auf dem Markt als im Supermarkt. Das Obst ist frischer und die Preise sind niedriger. Es ist auch eine gute Gelegenheit, die Nachbarn zu treffen.",
    translation: "Every Saturday morning I go to the market in my neighborhood. The sellers come early to set up their stalls. You can find fruit, vegetables, cheese, bread, and flowers there. I like to talk to the vendors, they are always very nice. I prefer buying at the market rather than at the supermarket. The fruit is fresher and the prices are lower. It is also a good opportunity to meet the neighbors.",
    arTranslation: "كل يوم سبت صباحاً أذهب إلى السوق في حيّي. يصل البائعون مبكراً لتركيب أكشاكهم. يمكن العثور هناك على فواكه وخضروات وجبن وخبز وزهور. أحب التحدث مع البائعين، هم ودودون دائماً. أفضّل الشراء من السوق بدلاً من السوبرماركت. الفواكه أطزج والأسعار أقل. إنها أيضاً فرصة جيدة للقاء الجيران.",
  },
  {
    title: "Im Hotel",
    text: "Letzten Monat war ich geschäftlich in Berlin und habe in einem Hotel übernachtet. Das Hotel war im Zentrum und sehr gut angebunden. Ich habe ein Einzelzimmer gebucht, es war sauber und gemütlich. Das Frühstück war im Preis inbegriffen und es gab eine große Auswahl. Das Personal war sehr hilfsbereit. Am Abend bin ich in die Stadt gegangen und habe ein Museum besucht. Ich würde dieses Hotel jedem empfehlen.",
    translation: "Last month I was in Berlin on business and stayed at a hotel. The hotel was in the center and very well connected. I booked a single room, it was clean and cozy. Breakfast was included in the price and there was a large selection. The staff was very helpful. In the evening I went into the city and visited a museum. I would recommend this hotel to anyone.",
    arTranslation: "الشهر الماضي كنت في برلين في رحلة عمل ونزلت في فندق. كان الفندق في المركز ومتصل جيداً. حجزت غرفة مفردة، كانت نظيفة ومريحة. الفطور كان مشمولاً في السعر وكان هناك تشكيلة واسعة. الموظفون كانوا مفيدين جداً. في المساء ذهبت إلى المدينة وزرت متحفاً. أوصي بهذا الفندق لأي شخص.",
  },
  {
    title: "Mein Freund",
    text: "Mein bester Freund heißt Stefan. Wir kennen uns seit der Grundschule. Stefan ist sehr lustig und immer gut gelaunt. Er spielt gerne Gitarre und singt. Wir treffen uns oft am Wochenende und gehen zusammen joggen. Stefan studiert Informatik an der Universität. Er will später als Programmierer arbeiten. Er ist auch sehr hilfsbereit, wenn ich ein Problem habe. Ich bin froh, so einen guten Freund zu haben.",
    translation: "My best friend's name is Stefan. We have known each other since primary school. Stefan is very funny and always in a good mood. He likes to play guitar and sing. We often meet on the weekend and go jogging together. Stefan is studying computer science at university. He wants to work as a programmer later. He is also very helpful when I have a problem. I am glad to have such a good friend.",
    arTranslation: "صديقي الأفضل اسمه ستيفان. نعرف بعضنا البعض منذ المدرسة الابتدائية. ستيفان مضحك جداً ودائماً بحالة مزاجية جيدة. يحب العزف على الغيتار والغناء. نلتقي في عطلة الأسبوع ونذهب معاً للجري. ستيفان يدرس الحاسوب في الجامعة. يريد العمل كمبرمج لاحقاً. هو مساعد أيضاً عندما أكون لدي مشكلة. أنا سعيد لأن لدي صديقاً جيداً هكذا.",
  },
  {
    title: "Mein Hobby",
    text: "Mein Hobby ist Fotografieren. Ich mache seit drei Jahren Fotos. Ich fotografiere am liebsten die Natur: Blumen, Bäume und Landschaften. Am Wochenende fahre ich oft in den Wald oder an den See. Ich habe eine digitale Kamera von meiner Firma geschenkt bekommen. Ich finde Fotografieren sehr entspannend. Manchmal poste ich meine Fotos im Internet. Meine Freunde sagen, meine Fotos sind sehr schön. Ich möchte später einen Fotografiekurs besuchen.",
    translation: "My hobby is photography. I have been taking photos for three years. I prefer to photograph nature: flowers, trees, and landscapes. On the weekend I often go to the forest or to the lake. I received a digital camera as a gift from my company. I find photography very relaxing. Sometimes I post my photos on the internet. My friends say my photos are very beautiful. I would like to take a photography course later.",
    arTranslation: "هوايتي هي التصوير الفوتوغرافي. أصور الصور منذ ثلاث سنوات. أحب تصوير الطبيعة: الأزهار والأشجار والمناظر الطبيعية. في عطلة الأسبوع أذهب غالباً إلى الغابة أو إلى البحيرة. تلقيت كاميرا رقمية كهدية من شركتي. أجد التصوير ممتعاً جداً. أحياناً أنشر صوري على الإنترنت. أصدقائي يقولون إن صوري جميلة جداً. أريد الالحاق بدورة تصوير لاحقاً.",
  },
];

const B1_TEXTS: ReadingText[] = [
  {
    title: "Meine Reise",
    text: "Im Sommer habe ich eine Reise nach Spanien gemacht. Ich bin mit dem Flugzeug nach Barcelona geflogen und habe dort eine Woche verbracht. Ich habe die Sagrada Família besucht, ein ganz besonderes Gebäude von Antoni Gaudí. Das Meer war wunderschön und das Essen fantastisch. Ich habe Paella und Tapas probiert, beides hat mir sehr gut geschmeckt. Die Menschen waren freundlich und gastfreundlich. Ich habe auch ein paar spanische Wörter gelernt. Es war eine unvergessliche Erfahrung, und ich möchte definitiv wiederkommen.",
    translation: "In the summer I took a trip to Spain. I flew to Barcelona and spent a week there. I visited the Sagrada Família, a very special building by Antoni Gaudí. The sea was beautiful and the food was fantastic. I tried paella and tapas, both tasted very good. The people were friendly and hospitable. I also learned a few Spanish words. It was an unforgettable experience, and I definitely want to come back.",
    arTranslation: "في الصيف قمت برحلة إلى إسبانيا. طرت إلى برشلونة وقضيت أسبوعاً هناك. زرت ساغرادا فاميليا، مبنى خاصاً من تصميم أنطوني غاودي. البحر كان جميلاً والأكل كان رائعاً. جربت البائيا والتاكاس، كلاهما أعجبنيมากๆً. كانوا ودودين ومضيافين. تعلمت أيضاً بضع كلمات إسبانية. كانت تجربة لا تُنسى، وأريد العودة بالتأكيد.",
  },
  {
    title: "Mein Beruf",
    text: "Ich arbeite seit fünf Jahren als Ingenieur in einem großen Unternehmen. Mein Job ist anspruchsvoll, aber ich liebe ihn. Ich entwerfe technische Lösungen für verschiedene Projekte. Meine Kollegen sind kompetent und wir arbeiten gut zusammen. Manchmal muss ich Überstunden machen, aber das gehört dazu. Ich habe vor kurzem eine Weiterbildung abgeschlossen, weil ich mich ständig weiterentwickeln möchte. Ein guter Beruf bedeutet für mich nicht nur Geld verdienen, sondern auch etwas Sinnvolles zu tun.",
    translation: "I have been working as an engineer in a large company for five years. My job is demanding, but I love it. I design technical solutions for various projects. My colleagues are competent and we work well together. Sometimes I have to work overtime, but that is part of it. I recently completed further training because I want to keep developing. A good job for me means not only earning money but also doing something meaningful.",
    arTranslation: "أعمل منذ خمس سنوات كمهندس في شركة كبيرة. وظيفتي تتطلب جهداً لكنني أحبها. أصمم حلولاً تقنية لمختلف المشاريع. زملائي أكفاء ونعمل معاً بشكل جيد. أحياناً يجب أن أعمل ساعات إضافية لكن هذا جزء من الوظيفة. أكملت مؤخراً دورة تطوير لأنني أريد الاستمرار في التطور. الوظيفة الجيدة بالنسبة لي لا تعني فقط كسب المال بل أيضاً فعل شيء مفيد.",
  },
  {
    title: "Gesundheit",
    text: "Gesundheit ist das Wichtigste im Leben. Um gesund zu bleiben, sollte man regelmäßig Sport treiben und sich ausgewogen ernähren. Es ist wichtig, viel Wasser zu trinken und genug zu schlafen. Leider neigen viele Menschen dazu, ungesund zu essen und sich zu wenig zu bewegen. Stress ist ebenfalls ein Risikofaktor für die Gesundheit. Man sollte daher auf sein psychisches Wohlbefinden achten. Regelmäßige Vorsorgeuntersuchungen können Krankheiten frühzeitig erkennen. In die eigene Gesundheit zu investieren ist immer eine gute Entscheidung.",
    translation: "Health is the most important thing in life. To stay healthy, one should exercise regularly and eat a balanced diet. It is important to drink plenty of water and get enough sleep. Unfortunately, many people tend to eat unhealthily and not move enough. Stress is also a risk factor for health. One should therefore pay attention to one's mental well-being. Regular preventive check-ups can detect diseases early. Investing in one's own health is always a good decision.",
    arTranslation: "الصحة هي أهم شيء في الحياة. للبقاء بصحة جيدة، يجب ممارسة الرياضة بانتظام وتناول الأكل المتوازن. من المهم شرب الكثير من الماء والنوم بشكل كافٍ. للأسف، يميل الكثير من الناس إلى تناول الطعام غير الصحي وعدم الحركة الكافية. الإجهاد عامل خطر آخر للصحة. لذلك يجب الاهتمام بالصحة النفسية. الفحوصات الوقائية المنتظمة يمكن أن تكتشف الأمراض مبكراً. الاستثمار في صحتك دائماً قرار جيد.",
  },
  {
    title: "Kultur",
    text: "Kultur prägt unser Leben auf viele Arten. Sie umfasst Musik, Literatur, Kunst, Theater und vieles mehr. Jedes Land hat seine eigenen kulturellen Traditionen, die es einzigartig machen. In Deutschland gibt es viele Museen, Opernhäuser und Bibliotheken, die der Öffentlichkeit offenstehen. Kulturelle Bildung hilft uns, die Welt besser zu verstehen und tolerant gegenüber anderen zu sein. Leider besuchen immer weniger junge Leute kulturelle Einrichtungen. Es ist wichtig, dass die nächste Generation unsere kulturellen Schätze weitergibt.",
    translation: "Culture shapes our lives in many ways. It includes music, literature, art, theater, and much more. Each country has its own cultural traditions that make it unique. In Germany there are many museums, opera houses, and libraries open to the public. Cultural education helps us better understand the world and be tolerant of others. Unfortunately, fewer and fewer young people visit cultural institutions. It is important that the next generation passes on our cultural treasures.",
    arTranslation: "الثقافة تشكل حياتنا بطرق كثيرة. تشمل الموسيقى والأدب والفن والمسرح والمزيد. كل دولة لها تقاليد ثقافية خاصة بها تجعلها فريدة من نوعها. في ألمانيا هناك العديد من المتاحف والمسارح والأمتعة المفتوحة للجمهور. التعليم الثقافي يساعدنا على فهم العالم بشكل أفضل والتسامح مع الآخرين. للأسف، يزور القليل من الشباب المؤسسات الثقافية. من المهم أن تنقل الجيل القادم كنوزنا الثقافية.",
  },
  {
    title: "Umwelt",
    text: "Der Schutz der Umwelt ist eines der wichtigsten Themen unserer Zeit. Die Luftverschmutzung nimmt in vielen Städten zu und das Klima verändert sich. Wir alle müssen verantwortungsvoller mit der Natur umgehen. Das Trennen von Müll, das Sparen von Energie und die Nutzung öffentlicher Verkehrsmittel sind wichtige Schritte. Auch der Wasserverbrauch sollte reduziert werden. Jeder Einzelne kann etwas tun, um die Umwelt zu schützen. Denn nur gemeinsam können wir unsere Erde für zukünftige Generationen bewahren.",
    translation: "Environmental protection is one of the most important topics of our time. Air pollution is increasing in many cities and the climate is changing. We all need to deal with nature more responsibly. Separating waste, saving energy, and using public transport are important steps. Water consumption should also be reduced. Each individual can do something to protect the environment. Because only together can we preserve our earth for future generations.",
    arTranslation: "حماية البيئة هي أحد أهم موضوعات عصرنا. التلوث الهوائي يتزايد في العديد من المدن المناخ يتغير. يجب علينا جميعاً أن نتعامل مع الطبيعة بشكل أكثر مسؤولية. فرز النفايات توفير الطاقة واستخدام وسائل النقل العام خطوات مهمة. يجب أيضاً تقليل استهلاك الماء. كل فرد يمكنه فعل شيء ما لحماية البيئة. لأننا معاً فقط نستطيع الحفاظ على كوكبنا للأجيال القادمة.",
  },
];

const B2_TEXTS: ReadingText[] = [
  {
    title: "Globalisierung",
    text: "Die Globalisierung hat die Welt in den letzten Jahrzehnten grundlegend verändert. Waren, Dienstleistungen und Informationen grenzüberschreitend ausgetauscht wie nie zuvor. Dies hat wirtschaftlichen Wachstum ermöglicht und den Lebensstandard vieler Menschen verbessert. Gleichzeitig führt die Globalisierung aber auch zu neuen Herausforderungen: Arbeitsplätze werden ins Ausland verlagert, lokale Kulturen geraten unter Druck und die Kluft zwischen Arm und Reich wächst. Es ist Aufgabe der Politik, diese Entwicklung zu steuern und fair zu gestalten. Denn die Globalisierung bietet sowohl Chancen als auch Risiken, und ob sie sich positiv auswirkt, h davon ab, wie wir mit ihr umgehen.",
    translation: "Globalization has fundamentally changed the world in recent decades. Goods, services, and information are exchanged across borders like never before. This has enabled economic growth and improved the standard of living for many people. At the same time, globalization also leads to new challenges: jobs are relocated abroad, local cultures come under pressure, and the gap between rich and poor grows. It is the task of politics to steer and shape this development fairly. For globalization offers both opportunities and risks, and whether it has a positive effect depends on how we deal with it.",
    arTranslation: "العولمة غيّرت العالم بشكل جذري في العقود الأخيرة. السلع والخدمات والمعلومات تتبادل عبر الحدود كما لم يسبق لها ذلك. أتاح هذا النمو الاقتصادي وحسّن معايش الكثير من الناس. في الوقت نفسه، تؤدي العولمة أيضاً إلى تحديات جديدة: الوظائف تُنقل إلى الخارج، والثقافات المحلية تتعرض للضغط، والفجوة بين الأغنياء والفقراء تتسع. من مهمة السياسة توجيه هذا التطور وتشكيله بشكل عادل. فالعولمة توفر فرصاً ومخاطر، وإيجابية تأثيرها يعتمد على كيفية تعاملنا معها.",
  },
  {
    title: "Technologie",
    text: "Die Technologie hat unser Leben in den letzten Jahren revolutioniert. Smartphones, soziale Medien und künstliche Intelligenz sind aus dem Alltag nicht mehr wegzudenken. Sie bieten enorme Vorteile: schneller Informationszugang, einfache Kommunikation und neue Möglichkeiten der Arbeit. Doch es gibt auch Schattenseiten. Der übermäßige Konsum von Medien kann die psychische Gesundheit beeinträchtigen, und der Schutz persönlicher Daten wird immer schwieriger. Zudem führt die Automatisierung zu Veränderungen auf dem Arbeitsmarkt. Wir müssen lernen, die Technologie verantwortungsvoll zu nutzen, ohne ihre Risiken zu ignorieren. Bildung und Reflexion sind dabei unverzichtbar.",
    translation: "Technology has revolutionized our lives in recent years. Smartphones, social media, and artificial intelligence are now indispensable in everyday life. They offer enormous advantages: fast access to information, easy communication, and new possibilities for work. But there are also downsides. Excessive media consumption can impair mental health, and protecting personal data is becoming increasingly difficult. Furthermore, automation is leading to changes in the labor market. We must learn to use technology responsibly without ignoring its risks. Education and reflection are essential in this.",
    arTranslation: "التكنولوجيا أحدثت ثورة في حياتنا في السنوات الأخيرة. الهواتف الذكية ووسائل التواصل الاجتماعي والذكاء الاصطناعي أصبحت جزءاً لا يتجزأ من الحياة اليومية. توفر مزايا هائلة: وصول سريع إلى المعلومات وتواصل سهل وإمكانيات جديدة للعمل. لكن هناك أيضاً جوانب سلبية. الاستهلاك المفرط للوسائط يمكن أن يضر بالصحة النفسية، وحماية البيانات الشخصية يصبح أصعب فأكثر. كما أن الأتمتة تؤدي إلى تغييرات في سوق العمل. يجب أن نتعلم استخدام التكنولوجيا بشكل مسؤول دون تجاهل مخاطرها. التعليم والتأمل ضروريان في هذا الصدد.",
  },
  {
    title: "Demokratie",
    text: "Die Demokratie gilt als vorherrschende Regierungsform in vielen Ländern der Welt. Sie gewährleistet die Teilhabe der Bürger an politischen Entscheidungen und schützt grundlegende Freiheiten. Dennoch sieht sie sich aktuellen Herausforderungen gegenüber: Politische Teilhabe sinkt in vielen Demokratien, Populismus gewinnt an Einfluss und Desinformation verbreitet sich rasant. Es ist daher entscheidend, dass Bürgerinnen und Bürger sich aktiv einbringen und kritisch denken. Eine starke Demokratie lebt vom engagement jeder Einzelnen und von einer unabhängigen Presse. Nur durch Wachsamkeit und Bildung kann die Demokratie langfristig stabil bleiben.",
    translation: "Democracy is considered the predominant form of government in many countries of the world. It guarantees the participation of citizens in political decisions and protects fundamental freedoms. Nevertheless, it faces current challenges: political participation is declining in many democracies, populism is gaining influence, and disinformation is spreading rapidly. It is therefore crucial that citizens actively engage and think critically. A strong democracy thrives on the engagement of each individual and on an independent press. Only through vigilance and education can democracy remain stable in the long term.",
    arTranslation: "الديمقراطية تعتبر الشكل السائد للحكم في كثير من بلدان العالم. تضمن مشاركة المواطنين في القرارات السياسية وتحمي الحريات الأساسية. ومع ذلك، تتعرض لتحديات حالية: المشاركة السياسية تنخفض في الديمقراطيات كثيرة، والشعبوية تكتسب نفوذاً، وانتشار المعلومات الكاذبة يتزايد بسرعة. لذلك من الحاسم أن يشارك المواطنين بنشاط ويفكروا بشكل نقدي.ديمقراطية قوية تعتمد على التزام كل فرد وعلى صحافة مستقلة. من خلال الحذر والتعليم فقط يمكن للديمقراطية أن تبقى مستقرة على المدى الطويل.",
  },
  {
    title: "Identität",
    text: "Identität ist ein komplexes Konzept, das sich aus vielen Faktoren zusammensetzt: Herkunft, Sprache, Religion, persönliche Erfahrungen und soziale Zugehörigkeit. Sie prägt, wie wir uns selbst sehen und wie wir mit der Welt interagieren. In einer zunehmend globalisierten Welt verändern sich Identitäten jedoch ständig. Migration, kultureller Austausch und das Internet führen dazu, dass Menschen sich mit verschiedenen Kulturen und Werten auseinandersetzen. Dies kann bereichernd sein, führt aber auch zu Spannungen. Es ist wichtig, dass wir lernen, Vielfalt als Stärke zu begreifen und gleichzeitig ein Gefühl der Zugehörigkeit zu bewahren. Identität ist kein festes Konstrukt, sondern ein lebendiger Prozess.",
    translation: "Identity is a complex concept that consists of many factors: origin, language, religion, personal experiences, and social affiliation. It shapes how we see ourselves and how we interact with the world. In an increasingly globalized world, however, identities are constantly changing. Migration, cultural exchange, and the internet lead people to engage with different cultures and values. This can be enriching, but it also leads to tensions. It is important that we learn to understand diversity as a strength while maintaining a sense of belonging. Identity is not a fixed construct, but a living process.",
    arTranslation: "الهوية مفهوم معقد يتكون من عوامل كثيرة: الأصل واللغة والدين والتجارب الشخصية والانتماء الاجتماعي. تشكل طريقة رؤيتنا لذاتنا وتفاعلنا مع العالم. في عالم يزداد عولمةً، تتغير الهويات باستمرار. الهجرة والتبادل الثقافي والإنترنت تدفع الناس للتعامل مع ثقافات وقيم مختلفة. يمكن أن يكون هذا مثرياً لكنه أيضاً يقود إلى توترات. من المهم أن نتعلم فهم التنوع باعتباره قوة مع الحفاظ على الشعور بالانتماء. الهوية ليست بناءً ثابتاً بل عملية حية.",
  },
  {
    title: "Zukunft",
    text: "Die Zukunft liegt in unseren Händen, und wie wir sie gestalten, wird die kommenden Generationen bestimmen. Technologische Entwicklungen wie künstliche Intelligenz und erneuerbare Energien bieten große Chancen, aber auch Risiken. Der Klimawandel stellt uns vor existenzielle Fragen, die dringende Handlung erfordern. Gleichzeitig müssen wir uns mit demografischem Wandel und sozialer Ungleichheit auseinandersetzen. Bildung, Innovation und globale Zusammenarbeit sind der Schlüssel für eine nachhaltige Zukunft. Jeder Einzelne kann durch sein Verhalten zum Wandel beitragen. Denn die Zukunft ist nicht vorbestimmt – wir gestalten sie durch unsere Entscheidungen heute.",
    translation: "The future is in our hands, and how we shape it will determine the coming generations. Technological developments such as artificial intelligence and renewable energies offer great opportunities, but also risks. Climate change poses existential questions that require urgent action. At the same time, we must address demographic change and social inequality. Education, innovation, and global cooperation are the key to a sustainable future. Each individual can contribute to change through their behavior. For the future is not predetermined – we shape it through our decisions today.",
    arTranslation: "المستقبل في أيدينا، وكيف نشكله سيحدد الأجيال القادمة. التطورات التكنولوجية مثل الذكاء الاصطناعي والطاقات المتجددة توفر فرصاً كبيرة لكنها أيضاً مخاطرة. التغير المناخي يضعنا أمام أسئلة وجودية تتطلب إجراءً عاجلاً. في الوقت نفسه، يجب أن نتناول التغير الديموغرافي وعدم المساواة الاجتماعية. التعليم والابتكار والتعاون العالمي هو مفتاح المستقبل المستدام. كل فرد يمكنه المساهمة في التغيير بسلوكه. لأن المستقبل ليس محدداً مسبقاً – نشكله بقراراتنا اليوم.",
  },
];

export const LEVEL_DE_TEXTS: Record<string, ReadingText[]> = {
  A1: A1_TEXTS,
  A2: A2_TEXTS,
  B1: B1_TEXTS,
  B2: B2_TEXTS,
};
