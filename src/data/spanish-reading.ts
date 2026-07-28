import { ReadingText } from "./reading";

const A1_TEXTS: ReadingText[] = [
  {
    title: "Mi Familia",
    text: "Mi familia es pequeña. Mi padre se llama Carlos y mi madre se llama María. Tengo un hermano, se llama Luis, y una hermana, se llama Ana. Mi padre trabaja en una oficina y mi madre es profesora. Los fines de semana vamos al parque. A mi hermano le gusta jugar al fútbol y a mi hermana le gusta leer. Tenemos un perro, se llama Max. Es muy simpático.",
    translation: "My family is small. My father's name is Carlos and my mother's name is María. I have a brother, his name is Luis, and a sister, her name is Ana. My father works in an office and my mother is a teacher. On the weekend we go to the park. My brother likes to play football and my sister likes to read. We have a dog, his name is Max. He is very friendly.",
    arTranslation: "عائلتي صغيرة. أبي اسمه كارلوس وأمي اسمها ماريا. لدي أخ اسمه لويس وأخت اسمها آنا. أبي يعمل في مكتب وأمي معلمة. في عطلة الأسبوع نذهب إلى الحديقة. أخي يحب لعب كرة القدم وأختي تحب القراءة. لدينا كلب اسمه ماكس. هو لطيف جداً.",
  },
  {
    title: "Mi Día",
    text: "Me levanto a las siete. Me ducho y me visto. A las ocho desayuno con mi familia. Luego voy al trabajo en autobús. Trabajo de nueve a cinco. Al mediodía como en la cantina. Por la tarde sigo trabajando. A las seis estoy en casa. Por la noche veo la tele y leo un libro. A las diez me acuesto.",
    translation: "I get up at seven. I shower and get dressed. At eight I have breakfast with my family. Then I go to work by bus. I work from nine to five. At noon I eat in the cafeteria. In the afternoon I continue working. At six I am home. In the evening I watch TV and read a book. At ten I go to bed.",
    arTranslation: "أستيقظ في السابعة. أستحم وأرتدي ملابسي. في الثامنة أتناول فطوري مع عائلتي. ثم أذهب إلى العمل بالحافلة. أعمل من التاسعة حتى الخامسة. في الظهر آكل في قاعة الطعام. في بعد الظهر أستمر في العمل. في السادسة أكون في البيت. في المساء أشاهد التلفاز وأقرأ كتاباً. في العاشرة أنام.",
  },
  {
    title: "Mi Desayuno",
    text: "Desayuno todos los días a las ocho. Como un trozo de pan con mantequilla y mermelada. Bebo un vaso de leche o café. A veces como también un huevo y un trozo de queso. Mi hermana solo come cereales con yogur. Mi padre siempre bebe café. Dice que sin café no puede trabajar. El desayuno es la comida más importante del día.",
    translation: "I have breakfast every day at eight. I eat a piece of bread with butter and jam. I drink a glass of milk or coffee. Sometimes I also eat an egg and a piece of cheese. My sister only eats cereal with yogurt. My father always drinks coffee. He says without coffee he cannot work. Breakfast is the most important meal of the day.",
    arTranslation: "أتناول فطوري كل يوم في الثامنة. آكل قطعة خبز بالزبدة والمرملاد. أشرب كوباً من الحليب أو القهوة. أحياناً آكل أيضاً بيضة وقطعة جبن. أختي تأكل حبوب الصباح مع الزبادي. أبي يشرب القهوة دائماً. يقول إنه بدون قهوة لا يمكنه العمل. الفطور هو أهم وجبة في اليوم.",
  },
  {
    title: "El Tiempo",
    text: "Hoy el tiempo es muy bueno. El sol brilla y el cielo está azul. Hace calor, unos veintiún grados. Ayer llovía y hacía frío. Mañana también hará sol. En verano hace mucho calor. En invierno nevado a menudo y hace mucho frío. Me gusta el otoño porque los colores de las hojas son muy bonitos.",
    translation: "Today the weather is very nice. The sun is shining and the sky is blue. It is warm, about twenty-one degrees. Yesterday it rained and it was cold. Tomorrow it might be sunny too. In summer it is very hot. In winter it often snows and it is very cold. I like autumn because the colors of the leaves are very beautiful.",
    arTranslation: "الطقس اليوم جميل جداً. الشمس مشرقة والسماء زرقاء. الجو دافئ، حوالي واحد وعشرين درجة. أمس كان المطر يهطل وكان الجو بارداً. غداً قد يكون مشمساً أيضاً. في الصيف يكون الجو حاراً جداً. في الشتاء كثيراً ما تتساقط الثلوج ويكون الجو بارداً جداً. أحب الخريف لأن ألوان الأوراق جميلة جداً.",
  },
  {
    title: "Mi Hogar",
    text: "Mi casa tiene cuatro habitaciones. Hay una cocina, un salón, dos dormitorios y un baño. En el salón hay un sofá, una mesa y un televisor. En mi dormitorio tengo una cama, una mesita de noche y un armario. La cocina es grande. Comemos en la cocina. Quiero mi hogar porque es tranquilo y acogedor.",
    translation: "My house has four rooms. There is a kitchen, a living room, two bedrooms, and a bathroom. In the living room there is a sofa, a table, and a television. In my bedroom I have a bed, a nightstand, and a wardrobe. The kitchen is big. We eat in the kitchen. I love my home because it is quiet and cozy.",
    arTranslation: "بيتي يتكون من أربع غرف. هناك مطبخ وغرفة معيشة وغرفتي نوم وحمام. في غرفة المعيشة أريكة وطاولة وتلفاز. في غرفتي سرير وطاولة جانبية وخزانة. المطبخ كبير. نأكل في المطبخ. أحب منزلي لأنه هادئ ومريح.",
  },
];

const A2_TEXTS: ReadingText[] = [
  {
    title: "En el Restaurante",
    text: "Ayer por la noche fui a un restaurante con amigos. El restaurante era muy acogedor y el personal era amable. Miré el menú y me decidí por una ensalada y un filete. Mi amigo pidió pizza y mi amiga pidió pasta. La comida estaba muy rica. También bebimos vino. La cuenta costó cuarenta euros. Pasamos una velada maravillosa.",
    translation: "Yesterday evening I went to a restaurant with friends. The restaurant was very cozy and the staff was friendly. I looked at the menu and decided on a salad and a steak. My friend ordered pizza and my friend ordered pasta. The food was very delicious. We also drank wine. The bill cost forty euros. We had a wonderful evening.",
    arTranslation: "أمس ذهبت إلى مطعم مع أصدقائي. المطعم كان م舒适的اً والموظفون كانوا وديدين. نظرت إلى القائمة وقررت طلب سلطة ولحماً. صديقي طلب بيتزا وصديقتي طلبت معكرونة. الطعام كان لذيذاً جداً. شربنا أيضاً النبيذ. الفاتورة كلفت أربعين يورو. قضينا مساء رائعاً.",
  },
  {
    title: "Mi Rutina Diaria",
    text: "Me despierto a las seis y media de la mañana. Me ducho me visto rápidamente. Desayuno cereales con leche. Salgo de casa a las siete y cuarto. Voy al trabajo en metro. Llego a las ocho. Trabajo de nueve a cinco. Al mediodía como con mis compañeros. Por la tarde termino las tareas pendientes. A las seis y media vuelvo a casa. Por la noche ceno y veo un poco de televisión. Me acuesto a las once.",
    translation: "I wake up at six thirty in the morning. I shower and get dressed quickly. I have cereal with milk for breakfast. I leave the house at seven fifteen. I go to work by subway. I arrive at eight. I work from nine to five. At noon I eat with my colleagues. In the afternoon I finish pending tasks. At six thirty I return home. In the evening I have dinner and watch a little television. I go to bed at eleven.",
    arTranslation: "أستيقظ في السادسة والنصف صباحاً. أستحم وأرتدي ملابسي بسرعة. آكل حبوب مع حليب للفطور. أخرج من البيت في السابعة والربع. أذهب إلى العمل بالمترو. أصل في الثامنة. أعمل من التاسعة حتى الخامسة. في الظهر آكل مع زملائي. في بعد الsetter من المهام المعلقة. في السادسة والنصف أعود إلى البيت. في المساء آكل العشاء وأشاهد التلفاز قليلاً. أنام في الحادية عشرة.",
  },
  {
    title: "Un Viaje a la Playa",
    text: "El verano pasado viajé a la costa con mi familia. El viaje en coche duró cuatro horas. El hotel estaba cerca de la playa. La habitación tenía vistas al mar. Cada día íbamos a la playa por la mañana. Mi hermano y yo nadábamos en el mar. Por la tarde paseábamos por el pueblo. Comíamos pescado fresco en los restaurantes. El último día visitamos un castillo antiguo. Fue unas vacaciones inolvidables.",
    translation: "Last summer I traveled to the coast with my family. The car trip lasted four hours. The hotel was near the beach. The room had views of the sea. Every morning we went to the beach. My brother and I swam in the sea. In the afternoon we walked through the village. We ate fresh fish in the restaurants. On the last day we visited an old castle. It was an unforgettable vacation.",
    arTranslation: "الصيف الماضي سافرت إلى الساحل مع عائلتي. رحلة السيارة استمرت أربع ساعات. الفندق كان بالقرب من الشاطئ. الغرفة كانت تطل على البحر. كل صباح كنا نذهب إلى الشاطئ. أخي وأنا كنا نسبح في البحر. في بعد الظهر كنا نمشي في القرية. كنا نأكل السمك الطازج في المطاعم. في اليوم الأخير زرنا قلعة قديمة. كانت عطلة لا تُنسى.",
  },
  {
    title: "El Clima en España",
    text: "España tiene un clima muy diverso. En el norte llueve mucho y el clima es fresco. En el sur hace mucho sol y el clima es cálido. En el centro las estaciones están bien definidas. En primavera el tiempo es agradable. En otoño las hojas cambian de color. En invierno en algunas regiones nieva. En verano la gente va a la playa. El Mediterráneo es muy popular en verano.",
    translation: "Spain has a very diverse climate. In the north it rains a lot and the climate is cool. In the south there is a lot of sun and the climate is warm. In the center the seasons are well defined. In spring the weather is pleasant. In autumn the leaves change color. In winter in some regions it snows. In summer people go to the beach. The Mediterranean is very popular in summer.",
    arTranslation: "إسبانيا لها مناخ متنوع جداً. في الشمال يمطر كثيراً والمناخ بارد. في الجنوب تشرق الشمس كثيراً والمناخ دافئ. في الوسط الفصول محددة جيداً. في الربيع الطقس ممتع. في الخريف تتغير ألوان الأوراق. في الشتاء في بعض المناطق تتساقط الثلوج. في الصيف الناس يذهبون إلى الشاطئ. البحر الأبيض المتوسط مشهور جداً في الصيف.",
  },
  {
    title: "La Comida Española",
    text: "La comida española es muy variada. El desayuno suele ser ligero: tostadas con aceite y café. El almuerzo es la comida principal del día. Se come entre dos y cuatro de la tarde. La cena es más ligera y se cena entre nueve y once. Los tapas son muy populares. Hay muchos tipos de tapas: patatas bravas, jamón, tortilla española. La paella es un plato típico de Valencia. El gazpacho es una sopa fría de tomate.",
    translation: "Spanish food is very varied. Breakfast is usually light: toast with oil and coffee. Lunch is the main meal of the day. It is eaten between two and four in the afternoon. Dinner is lighter and is eaten between nine and eleven. Tapas are very popular. There are many types of tapas: patatas bravas, ham, Spanish tortilla. Paella is a typical dish from Valencia. Gazpacho is a cold tomato soup.",
    arTranslation: "الطعام الإسباني متنوع جداً. الفطور عادة خفيف: توست مع زيت وقهوة. الغداء هو الوجبة الرئيسية في اليوم. يُ吃 بين الثانية والرابعة بعد الظهر. العشاء أخف ويُ吃 بين التاسعة والحادية عشرة. التاباس شائعة جداً. هناك أنواع كثيرة من التاباس: بطاطا حارة، خنزير، تورتيلا إسبانية. البائلا طبق نموذجي من فالنسيا. الجازباتشو حساء بارد من الطماطم.",
  },
];

const B1_TEXTS: ReadingText[] = [
  {
    title: "La Educación en España",
    text: "La educación en España es obligatoria hasta los dieciséis años. El sistema educativo se divide en educación infantil, primaria, secundaria y universitaria. La educación primaria va de los seis a los doce años. La secundaria va de los doce a los dieciséis. Después los estudiantes pueden estudiar bachillerato o formación profesional. La universidad dura entre cuatro y seis años según la carrera. El gobierno invierte mucho en educación. Sin embargo, hay problemas como la falta de profesores y la obsolescencia de los edificios escolares.",
    translation: "Education in Spain is compulsory until the age of sixteen. The education system is divided into infant, primary, secondary, and university education. Primary education goes from six to twelve years. Secondary goes from twelve to sixteen. After that, students can study bachillerato or vocational training. University lasts between four and six years depending on the degree. The government invests a lot in education. However, there are problems such as the shortage of teachers and the obsolescence of school buildings.",
    arTranslation: "التعليم في إسبانيا إلزامي حتى سن السادسة عشرة. ينقسم النظام التعليمي إلى تعليم روضي وابتدائي وإعدادي وجامعي. التعليم الابتدائي من السادسة إلى الثانية عشرة. الإعدادي من الثانية عشرة إلى السادسة عشرة. بعدها يمكن للطلاب دراسة البكالوريا أو التدريب المهني. الجامعة تستمر من أربع إلى ست سنوات حسب التخصص. الحكومة تستثمر كثيراً في التعليم. لكن هناك مشاكل مثل نقص المعلמים وتقادم مباني المدارس.",
  },
  {
    title: "El Teletrabajo",
    text: "El teletrabajo se ha convertido en una tendencia cada vez más popular. Muchas empresas han adoptado este modelo de trabajo. Los empleados pueden trabajar desde casa o desde cualquier lugar con conexión a internet. Las ventajas incluyen la flexibilidad horaria y la eliminación del tiempo de desplazamiento. Sin embargo, también hay desventajas. La soledad y la dificultad para separar la vida personal y laboral son problemas comunes. Los expertos recomiendan crear un espacio de trabajo dedicado y establecer horarios regulares.",
    translation: "Remote work has become an increasingly popular trend. Many companies have adopted this work model. Employees can work from home or from anywhere with internet connection. Advantages include schedule flexibility and the elimination of commute time. However, there are also disadvantages. Loneliness and the difficulty of separating personal and work life are common problems. Experts recommend creating a dedicated workspace and establishing regular hours.",
    arTranslation: "العمل عن بُعد أصبح اتجاهاً متزايداً. تبنت العديد من الشركات هذا النموذج. يمكن للموظفين العمل من المنزل أو من أي مكان مع اتصال بالإنترنت. تشمل المرونة في المواعيد وإلغاء وقت التنقل. لكن هناك أيضاً عيوب. العزلة وصعوبة فصل الحياة الشخصية والعملية مشاكل شائعة. يوصي الخلقاء بإنشاء مساحة عمل مخصصة وتحديد مواعيد منتظمة.",
  },
  {
    title: "La Bicicleta en la Ciudad",
    text: "Cada vez más personas usan la bicicleta para desplazarse por la ciudad. Es un medio de transporte económico y respetuoso con el medio ambiente. Muchas ciudades han creado carriles bici para mejorar la seguridad. El alquiler de bicicletas públicas también está creciendo. Sin embargo, los ciclistas urbanos enfrentan desafíos. La falta de carriles bici en algunas zonas es un problema. El clima también puede ser un obstáculo. A pesar de ello, el número de ciclistas urbanos sigue aumentando.",
    translation: "More and more people use the bicycle to get around the city. It is an economical and environmentally friendly means of transport. Many cities have created bike lanes to improve safety. Public bike rental is also growing. However, urban cyclists face challenges. The lack of bike lanes in some areas is a problem. The weather can also be an obstacle. Despite this, the number of urban cyclists continues to increase.",
    arTranslation: "استخدم المزيد والمزيد من الناس الدراجة للتنقل في المدينة. وسيلة نقل اقتصادية وصديقة للبيئة. أنشأت العديد من المدن مسارات الدراجات لتحسين السلامة. التأجير العام للدراجات يزداد أيضاً. لكن راكبو الدراجات في المدينة يواجهون تحديات. عدم وجود مسارات في بعض المناطق مشكلة. الطقس أيضاً قد يكون عقبة. على الرغم من ذلك، يزداد عدد راكبي الدراجات في المدن.",
  },
  {
    title: "El Deporte en España",
    text: "El deporte es muy importante en la cultura española. El fútbol es el deporte más popular. Los dos equipos más importantes son el Real Madrid y el FC Barcelona. El tenis también es muy popular. Rafael Nadal es uno de los mejores tenistas de la historia. En el sur se practica mucho el pádel. El ciclismo es otra actividad popular. Cada año se celebra la Vuelta a España. En las zonas costeras se practican deportes acuáticos como el surf y el windsurf.",
    translation: "Sport is very important in Spanish culture. Football is the most popular sport. The two most important teams are Real Madrid and FC Barcelona. Tennis is also very popular. Rafael Nadal is one of the best tennis players in history. In the south, padel is widely practiced. Cycling is another popular activity. Every year the Tour of Spain is celebrated. In coastal areas water sports such as surfing and windsurfing are practiced.",
    arTranslation: "الرياضة مهمة جداً في الثقافة الإسبانية. كرة القدم هي الرياضة الأكثر شعبية. الفريقان الأهم هما ريال مدريد وبرشلونة. التنس مشهور أيضاً. رافاييل نادال من أفضل لاعبي التنس في التاريخ. في الجنوب يُمارَس البادل بكثرة. ركوب الدراجات نشاط شائع آخر. كل عام يُحتفل بدورة إسبانيا. في المناطق الساحلية تُمارَس الرياضات المائية مثل ركوب الأمواج.",
  },
  {
    title: "La Tecnología y los Mayores",
    text: "Cada vez más personas mayores están adoptando la tecnología. Los teléfonos inteligentes les permiten mantenerse en contacto con la familia. Las aplicaciones de videollamadas son especialmente populares. También usan internet para comprar en línea y acceder a servicios. Sin embargo, algunos mayores tienen dificultades para usar la tecnología. La falta de conocimientos digitales es una barrera. Por eso se han creado cursos específicos para mayores. Aprender a usar la tecnología les ayuda a ser más independientes.",
    translation: "More and more older people are adopting technology. Smartphones allow them to stay in touch with family. Video call applications are especially popular. They also use the internet to shop online and access services. However, some older people have difficulty using technology. The lack of digital knowledge is a barrier. That's why specific courses for older people have been created. Learning to use technology helps them be more independent.",
    arTranslation: "يتبنى المزيد والمزيد من كبار السن التكنولوجيا. تسمح لهم الهواتف الذكية بالبقاء على اتصال بعائلاتهم. تطبيقات المكالمة المرئية شائعة جداً. يستخدمون الإنترنت أيضاً للتسوق عبر الإنترنت والوصول إلى الخدمات. لكن بعض كبار السن يواجهون صعوبة في استخدام التكنولوجيا. عدم المعرفة الرقمية حاجز. لهذا تم إنشاء دورات محددة لكبار السن. تعلم استخدام التكنولوجيا يساعدهم على تحقيق استقلالية أكبر.",
  },
];

const B2_TEXTS: ReadingText[] = [
  {
    title: "El Futuro de las Ciudades",
    text: "Las ciudades del futuro serán más inteligentes y sostenibles. La tecnología permitirá gestionar mejor los recursos como el agua y la energía. Los edificios serán más eficientes energéticamente. El transporte será eléctrico y compartido. La planificación urbana tendrá en cuenta la calidad de vida. Habrá más zonas verdes y espacios peatonales. La participación ciudadana será clave para tomar decisiones. El objetivo es crear ciudades más habitables y respetuosas con el medio ambiente.",
    translation: "Future cities will be smarter and more sustainable. Technology will allow better management of resources like water and energy. Buildings will be more energy efficient. Transport will be electric and shared. Urban planning will take quality of life into account. There will be more green areas and pedestrian spaces. Citizen participation will be key to making decisions. The goal is to create more livable and environmentally friendly cities.",
    arTranslation: "مدن المستقبل ستكون أكثر ذكاءً واستدامة. ستسمح التكنولوجية بإدارة أفضل للموارد مثل الماء والطاقة. ستكون المباني أكثر كفاءة في الطاقة. سينقل الكهرباء والمشاركة. التخطيط الحضري سيأخذ في ال考虑 جودة الحياة. سيكون هناك مساحات خضراء ومساحات للمشاة أكثر. ستكون مشاركة المواطنين حاسمة في اتخاذ القرارات. الهدف هو إنشاء مدن أكثر قابلية للسكن واحتراماً للبيئة.",
  },
  {
    title: "La Inteligencia Artificial en la Medicina",
    text: "La inteligencia artificial está revolucionando la medicina. Los algoritmos pueden detectar enfermedades antes que los médicos. La cirugía robótica permite operaciones más precisas. Los medicamentos personalizados mejoran los tratamientos. Sin embargo, el uso de la IA en medicina plantea dilemas éticos. ¿Quién es responsable si un algoritmo comete un error? ¿Cómo se protegen los datos de los pacientes? Estos son desafíos que la sociedad debe afrontar.",
    translation: "Artificial intelligence is revolutionizing medicine. Algorithms can detect diseases before doctors. Robotic surgery allows more precise operations. Personalized medicine improves treatments. However, the use of AI in medicine raises ethical dilemmas. Who is responsible if an algorithm makes a mistake? How are patient data protected? These are challenges that society must face.",
    arTranslation: "الذكاء الاصطناعي يُحدث ثورة في الطب. يمكن للخوارزميات كشف الأمراض قبل الأطباء. الجراحة الروبوتية تسمح بعمليات أكثر دقة. الطب الشخصي يحسّن العلاجات. لكن استخدام الذكاء الاصطناعي في الطب يثير معضلات أخلاقية. من المسؤول إذا أخطأت الخوارزمية؟ كيف تُحمَى بيانات المرضى؟ هذه تحديات يجب على المجتمع مواجهتها.",
  },
  {
    title: "El Turismo Sostenible",
    text: "El turismo es una industria importante pero puede causar problemas. La masificación turística deteriora los destinos. Los residentes pueden ser desplazados por los precios altos. El turismo sostenible propone un modelo diferente. Busca minimizar el impacto ambiental. Promueve el respeto por la cultura local. Fomenta el comercio justo. Los viajeros deben ser conscientes de su impacto. Elegir alojamientos locales y respetar las costumbres son pasos importantes.",
    translation: "Tourism is an important industry but can cause problems. Tourist overcrowding deteriorates destinations. Residents can be displaced by high prices. Sustainable tourism proposes a different model. It seeks to minimize environmental impact. It promotes respect for local culture. It encourages fair trade. Travelers must be aware of their impact. Choosing local accommodation and respecting customs are important steps.",
    arTranslation: "السياحة صناعة مهمة لكنها قد تسبب مشاكل. الازدحام السياحي يُ损ّر الوجهات. يمكن أن يُزاحَ السكان بسبب الأسعار العالية. السياحة المستدامة تقترح نموذجاً مختلفاً. تسعى لتقليل التأثير البيئي. تروّج لاحترام الثقافة المحلية. تشجع التجارة العادلة. يجب أن يكون المسافرون واعين بتأثيرهم. اختيار الإقامة المحلية واحترام العادات خطوات مهمة.",
  },
];

export const LEVEL_ES_TEXTS: Record<string, ReadingText[]> = {
  A1: A1_TEXTS,
  A2: A2_TEXTS,
  B1: B1_TEXTS,
  B2: B2_TEXTS,
};
