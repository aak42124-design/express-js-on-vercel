// French reading texts for Section 4, by level.

export interface ReadingText {
  title: string;
  text: string;
  translation: string;
  arTranslation: string;
  /** Translations of the text's meaning keyed by UI language code: { en, ar, fr, es, de } */
  translations?: Record<string, string>;
}

const A1_TEXTS: ReadingText[] = [
  {
    title: "Ma journée",
    text: "Bonjour ! Je m'appelle Paul. Le matin, je me lève à sept heures. Je prends mon petit-déjeuner : du pain, du beurre et du café. Ensuite, je vais à l'école à pied. J'aime beaucoup l'école. Mon ami s'appelle Louis. Nous mangeons ensemble à midi. L'après-midi, je rentre à la maison. Le soir, je regarde la télévision et je lis un livre. Je me couche à dix heures.",
    translation: "Hello! My name is Paul. In the morning, I get up at seven o'clock. I have my breakfast: bread, butter, and coffee. Then, I go to school on foot. I like school a lot. My friend's name is Louis. We eat together at noon. In the afternoon, I go home. In the evening, I watch television and I read a book. I go to bed at ten o'clock.",
    arTranslation: "مرحباً! اسمي بول. في الصباح أستيقظ في السابعة. أتناول فطوري: خبز وزبدة وقهوة. ثم أذهب إلى المدرسة سيراً. أحب المدرسة كثيراً. صديقي اسمه لويس. نأكل معاً في الظهر. بعد الظهر أعود إلى البيت. في المساء أشاهد التلفزيون وأقرأ كتاباً. أنام في العاشرة.",
  },
  {
    title: "Ma famille",
    text: "J'ai une petite famille. Mon père s'appelle Jean et ma mère s'appelle Anne. J'ai un frère qui s'appelle Marc et une sœur qui s'appelle Léa. Mon père travaille dans un bureau et ma mère est professeur. Le week-end, nous allons au parc. Mon frère aime jouer au football et ma sœur aime lire. Nous avons un chien qui s'appelle Rex. Il est très gentil.",
    translation: "I have a small family. My father's name is Jean and my mother's name is Anne. I have a brother named Marc and a sister named Léa. My father works in an office and my mother is a teacher. On the weekend, we go to the park. My brother likes to play football and my sister likes to read. We have a dog named Rex. He is very kind.",
    arTranslation: "لدي أسرة صغيرة. أبي اسمه جان وأمي اسمها آن. لدي أخ اسمه مارك وأخت اسمها ليأ. أبي يعمل في مكتب وأمي أستاذة. في عطلة الأسبوع نذهب إلى الحديقة. أخي يحب لعب كرة القدم وأختي تحب القراءة. لدينا كلب اسمه ريكس. هو لطيف جداً.",
  },
  {
    title: "Au restaurant",
    text: "Ce soir, nous allons au restaurant. Je regarde le menu. Je voudrais une soupe et un plat de poisson. Mon père prend de la viande avec des pommes de terre. Ma mère choisit une salade. Pour le dessert, je prends une glace au chocolat. Le serveur est très poli. Nous buvons de l'eau et du vin. L'addition est de cinquante euros. C'est un bon repas !",
    translation: "Tonight, we go to the restaurant. I look at the menu. I would like a soup and a fish dish. My father has meat with potatoes. My mother chooses a salad. For dessert, I have chocolate ice cream. The waiter is very polite. We drink water and wine. The bill is fifty euros. It is a good meal!",
    arTranslation: "هذا المساء نذهب إلى المطعم. أنظر في القائمة. أريد شوربة وطبق سمك. أبي يأخذ لحماً مع بطاطا. أمي تختار سلطة. للحلوى آخذ آيس كريم بالشوكولاتة. النادل مهذب جداً. نشرب ماءاً ونبيذاً. الفاتورة خمسون يورو. إنها وجبة لذيذة!",
  },
  {
    title: "Les saisons",
    text: "Il y a quatre saisons : le printemps, l'été, l'automne et l'hiver. Au printemps, il fait doux et les fleurs poussent. En été, il fait chaud et nous allons à la plage. En automne, les feuilles tombent et il fait frais. En hiver, il fait froid et parfois il neige. Ma saison préférée est l'été parce que j'aime le soleil et les longues journées.",
    translation: "There are four seasons: spring, summer, autumn, and winter. In spring, it is mild and flowers grow. In summer, it is hot and we go to the beach. In autumn, leaves fall and it is cool. In winter, it is cold and sometimes it snows. My favorite season is summer because I like the sun and the long days.",
    arTranslation: "هناك أربعة فصول: الربيع والصيف والخريف والشتاء. في الربيع يعتدل الطقس وتتفتح الأزهار. في الصيف يكون الجو حاراً ونذهب إلى الشاطئ. في الخريف تتساقط الأوراق ويكون الجو بارداً قليلاً. في الشتاء يكون الجو بارداً وأحياناً تتساقط الثلوج. فصلي المفضل هو الصيف لأني أحب الشمس والأيام الطويلة.",
  },
  {
    title: "À la maison",
    text: "Ma maison a quatre pièces. Il y a une cuisine, un salon, deux chambres et une salle de bain. Dans le salon, il y a un canapé, une table et une télévision. Dans ma chambre, j'ai un lit, une table de nuit et une armoire. La cuisine est grande. Nous mangeons dans la cuisine. J'aime ma maison parce qu'elle est calme et confortable.",
    translation: "My house has four rooms. There is a kitchen, a living room, two bedrooms, and a bathroom. In the living room, there is a sofa, a table, and a television. In my bedroom, I have a bed, a nightstand, and a wardrobe. The kitchen is big. We eat in the kitchen. I like my house because it is calm and comfortable.",
    arTranslation: "بيتي يتكون من أربع غرف. هناك مطبخ وغرفة معيشة وغرفتي نوم وحمام. في غرفة المعيشة أريكة وطاولة وتلفاز. في غرفتي سرير وطاولة جانبية وخزانة. المطبخ كبير. نأكل في المطبخ. أحب بيتي لأنه هادئ ومريح.",
  },
];

const A2_TEXTS: ReadingText[] = [
  {
    title: "Mon voyage à Lyon",
    text: "Le week-end dernier, je suis allé à Lyon en train. Le voyage a duré deux heures. J'ai visité la vieille ville et ses ruelles étroites. J'ai mangé dans un petit restaurant typique. J'ai goûté une spécialité locale : la quenelle. L'après-midi, j'ai fait une promenade au bord du fleuve. Le soir, j'ai assisté à un concert de jazz. C'était une expérience formidable. Je voudrais y retourner.",
    translation: "Last weekend, I went to Lyon by train. The trip took two hours. I visited the old town and its narrow streets. I ate in a typical little restaurant. I tasted a local specialty: the quenelle. In the afternoon, I took a walk along the river. In the evening, I attended a jazz concert. It was a great experience. I would like to go back.",
    arTranslation: "في عطلة الأسبوع الماضية، سافرت إلى ليون بالقطار. استمرت الرحلة ساعتين. زرت المدينة القديمة وأزقتها الضيقة. تناولت الطعام في مطعم صغير تقليدي. تذوقت طعاماً محلياً: الكينيل. في بعد الظهر، مشيت بمحاذاة النهر. في المساء، حضرت حفلاً موسيقياً من نوع الجاز. كانت تجربة رائعة. أود أن أعود.",
  },
  {
    title: "Le marché du quartier",
    text: "Tous les samedis matin, il y a un marché dans mon quartier. Les vendeurs arrivent tôt pour installer leurs stands. On y trouve des fruits, des légumes, du fromage, du pain et des fleurs. J'aime parler avec les commerçants. Ils sont toujours aimables. Je préfère acheter mes produits au marché plutôt qu'au supermarché. Les fruits sont plus frais et moins chers. C'est aussi une occasion de rencontrer les voisins.",
    translation: "Every Saturday morning, there is a market in my neighborhood. The sellers arrive early to set up their stalls. You can find fruits, vegetables, cheese, bread, and flowers. I like to talk with the shopkeepers. They are always friendly. I prefer to buy my products at the market rather than at the supermarket. The fruits are fresher and cheaper. It is also an opportunity to meet the neighbors.",
    arTranslation: "كل يوم سبت صباحاً، هناك سوق في حيّي. يصل البائعون مبكراً لتركيب أكشاكهم. يمكن العثور على فواكه وخضروات وجبن وخبز وزهور. أحب التحدث مع أصحاب المتاجر. هم ودودون دائماً. أفضّل شراء منتجاتي من السوق بدلاً من السوبرماركت. الفواكه أطزج وأرخص. إنها أيضاً فرصة للقاء الجيران.",
  },
  {
    title: "Mon nouveau travail",
    text: "Depuis un mois, j'ai commencé un nouveau travail dans une entreprise de technologie. Mon bureau est au troisième étage. Mes collègues sont sympathiques et m'aident beaucoup. Je travaille de neuf heures à dix-huit heures. Le midi, nous déjeunons ensemble à la cantine. Mon patron est exigeant mais juste. J'ai beaucoup de responsabilités. Je dois organiser des réunions et préparer des rapports. Je suis content de ce changement.",
    translation: "For a month, I started a new job in a technology company. My office is on the third floor. My colleagues are friendly and help me a lot. I work from nine to six. At noon, we have lunch together in the cafeteria. My boss is demanding but fair. I have a lot of responsibilities. I must organize meetings and prepare reports. I am happy with this change.",
    arTranslation: "منذ شهر، بدأت عملاً جديداً في شركة تكنولوجيا. مكتبي في الطابق الثالث. زملائي ودودون ويساعدونني كثيراً. أعمل من التاسعة حتى السادسة. في الظهر، نتناول الطعام معاً في قاعة الطعام. مديري صارم لكنه عادل. لدي مسؤوليات كثيرة. يجب أن أنظم الاجتماعات وأحضّر التقارير. أنا سعيد بهذا التغيير.",
  },
  {
    title: "Une journée à la plage",
    text: "Hier, nous sommes allés à la plage avec des amis. Il faisait très beau. Nous avons posé nos serviettes sur le sable. D'abord, nous avons nagé dans la mer. L'eau était fraîche mais agréable. Ensuite, nous avons joué au beach-volley. À midi, nous avons pique-niqué : des sandwichs, de la salade et des fruits. L'après-midi, certains ont fait de la planche à voile. Le soir, nous avons regardé le coucher de soleil. C'était parfait.",
    translation: "Yesterday, we went to the beach with friends. The weather was very nice. We laid our towels on the sand. First, we swam in the sea. The water was cool but pleasant. Then, we played beach volleyball. At noon, we had a picnic: sandwiches, salad, and fruit. In the afternoon, some went windsurfing. In the evening, we watched the sunset. It was perfect.",
    arTranslation: "أمس، ذهبنا إلى الشاطئ مع أصدقاء. كان الطقس جميلاً جداً. وضعنا مناشفنا على الرمل. أولاً، سبحنا في البحر. كان الماء بارداً لكنه ممتع. ثم لعبنا الكرة الطائرة الشاطئية. في الظهر، تناولنا وجبة خفيفة: ساندويتشات وسلطة وفواكه. في بعد الظهر، تزلج بعضنا على الماء. في المساء، شاهدنا غروب الشمس. كان مثالياً.",
  },
  {
    title: "Les transports en commun",
    text: "Dans ma ville, il y a un bon réseau de transports en commun. On peut prendre le bus, le tram ou le métro. J'ai un abonnement mensuel qui coûte quarante euros. Le matin, je prends le tram pour aller au travail. Il arrive toutes les dix minutes. Le trajet dure vingt minutes. Parfois, il y a beaucoup de monde et je dois rester debout. Le soir, les transports fonctionnent jusqu'à minuit. C'est pratique.",
    translation: "In my city, there is a good public transport network. You can take the bus, tram, or metro. I have a monthly subscription that costs forty euros. In the morning, I take the tram to go to work. It arrives every ten minutes. The trip takes twenty minutes. Sometimes, there are many people and I have to stand. In the evening, the transport runs until midnight. It is convenient.",
    arTranslation: "في مدينتي، هناك شبكة نقل عام جيدة. يمكن أخذ الحافلة أو الترام أو المترو. لدي اشتراك شهري يكلف أربعين يورو. في الصباح، أخذ الترام للذهاب إلى العمل. يصل كل عشر دقائق. تستغرق الرحلة عشرين دقيقة. أحياناً، هناك الكثير من الناس ويجب أن أقف. في المساء، تعمل وسائل النقل حتى منتصف الليل. إنها عملية.",
  },
];

const B1_TEXTS: ReadingText[] = [
  {
    title: "L'importance de l'environnement",
    text: "De nos jours, la protection de l'environnement est devenue un enjeu majeur. La pollution augmente dans de nombreuses villes et la qualité de l'air se détériore. Les scientifiques alertent sur les conséquences du réchauffement climatique. Il est donc essentiel que chacun d'entre nous adopte des comportements plus respectueux. Tri sélectif, économie d'énergie, transports en commun : autant de gestes qui peuvent faire la différence. Bien que les défis soient considérables, il est encore possible d'agir si nous nous y prenons collectivement.",
    translation: "Nowadays, environmental protection has become a major issue. Pollution is increasing in many cities and air quality is deteriorating. Scientists warn about the consequences of global warming. It is therefore essential that each of us adopts more respectful behaviors. Recycling, energy saving, public transport: so many gestures that can make a difference. Although the challenges are considerable, it is still possible to act if we do it collectively.",
    arTranslation: "في يومنا هذا، أصبحت حماية البيئة قضية رئيسية. التلوث يتزايد في العديد من المدن وجودة الهواء تتدهور. يحذر العلماء من عواقب الاحتباس الحراري. من الضروري أن يتبنى كل واحد منا سلوكيات أكثر احتراماً. الفرز الانتقائي وتوفير الطاقة ووسائل النقل العام: هذه أفعال كثيرة يمكن أن تحدث الفرق. على الرغم من أن التحديات ضخمة، إلا أنه لا يزال من الممكن التدخل إذا تصرفنا بشكل جماعي.",
  },
  {
    title: "Le monde du travail en évolution",
    text: "Le monde du travail a profondément changé ces dernières années. Le télétravail, autrefois marginal, s'est largement développé. Beaucoup d'employés apprécient la flexibilité qu'il offre, même si certains estiment que les relations sociales en pâtissent. Les entreprises, quant à elles, ont dû adapter leur organisation. Les compétences requises évoluent rapidement : maîtrise des outils numériques, capacité à travailler en équipe à distance, autonomie. Face à ces transformations, la formation continue prend tout son sens. Il devient indispensable de se former tout au long de sa carrière.",
    translation: "The world of work has profoundly changed in recent years. Telework, once marginal, has largely developed. Many employees appreciate the flexibility it offers, even if some feel that social relationships suffer. Companies, for their part, have had to adapt their organization. Required skills evolve rapidly: mastery of digital tools, ability to work in remote teams, autonomy. Faced with these transformations, continuous training takes on its full meaning. It becomes essential to train throughout one's career.",
    arTranslation: "عالم العمل تغير بشكل جذري في السنوات الأخيرة. العمل عن بُعد، الذي كان هامشياً في السابق، قد تطور بشكل كبير. يقدّن العديد من الموظفين المرونة التي يوفرها، حتى لو كان البعض يشعر أن العلاقات الاجتماعية تتأثر. أما الشركات، فقد اضطرت لتأقلم تنظيماتها. المهارات المطلوبة تتطور بسرعة: إتقان الأدوات الرقمية، القدرة على العمل في فرق عن بُعد، الاستقلالية. في مواجهة هذه التحولات، يكتسب التدريب المستمر أهميته الكاملة. أصبح من الضروري التدريب طوال المسيرة المهنية.",
  },
  {
    title: "L'apprentissage des langues",
    text: "Apprendre une langue étrangère est une aventure passionnante mais exigeante. Au début, on se sent souvent démuni face à la quantité de vocabulaire et de règles grammaticales. Pourtant, avec de la régularité, des progrès apparaissent. Il est recommandé de s'immerger le plus possible : écouter des podcasts, regarder des films en version originale, lire la presse. La pratique orale reste fondamentale. N'hésitez pas à parler, même si vous faites des erreurs. C'est en se trompant que l'on apprend. La motivation et la persévérance sont les clés du succès.",
    translation: "Learning a foreign language is an exciting but demanding adventure. At first, one often feels helpless faced with the amount of vocabulary and grammar rules. However, with regularity, progress appears. It is recommended to immerse oneself as much as possible: listen to podcasts, watch films in original version, read the press. Oral practice remains fundamental. Do not hesitate to speak, even if you make mistakes. It is by making mistakes that one learns. Motivation and perseverance are the keys to success.",
    arTranslation: "تعلم لغة أجنبية مغامرة مثيرة لكنها تتطلب جهداً كبيراً. في البداية، يشعر المرء غالباً بالعجز أمام كمية المفردات وقواعد النحو. ومع ذلك، مع الممارسة المنتظمة، تظهر التقدمات. يُنصح بالغوص في اللغة قدر الإمكان: الاستماع إلى البودكاست، مشاهدة الأفلام بالنسخة الأصلية، قراءة الصحافة. الممارسة الشفوية لا تزال أساسية. لا تتردد في التحدث، حتى لو ارتكبت أخطاء. إننا نتعلم من أخطائنا. الدافع والمثابرة هما مفتاح النجاح.",
  },
  {
    title: "Vivre en ville ou à la campagne",
    text: "Le choix entre la ville et la campagne suscite souvent des débats passionnés. La vie urbaine offre de nombreux avantages : accès à la culture, aux services, aux emplois. Cependant, le rythme y est effréné et le coût de la vie élevé. À l'inverse, la campagne séduit par son cadre de vie paisible et son air pur. Les relations de proximité y sont plus fortes. Néanmoins, l'éloignement peut compliquer l'accès à certains services. Chacun doit trouver le juste équilibre selon ses priorités et son mode de vie.",
    translation: "The choice between the city and the countryside often sparks passionate debates. Urban life offers many advantages: access to culture, services, and jobs. However, the pace is frantic and the cost of living high. Conversely, the countryside appeals with its peaceful living environment and pure air. Proximity relationships are stronger there. Nevertheless, distance can complicate access to certain services. Everyone must find the right balance according to their priorities and lifestyle.",
    arTranslation: "الاختيار بين المدينة والريف غالباً ما يثير نقاشات عاطفية. الحياة الحضرية توفر مزايا عديدة: الوصول إلى الثقافة والخدمات والوظائف. غير أن الإيقاع فيها محموم وتكلفة الحياة مرتفعة. على العكس، يجذب الريف ببيئته الهادئة وهواءه النقي. العلاقات الجوارية فيه أقوى. ومع ذلك، قد يُعقّد البعد الوصول إلى بعض الخدمات. يجب على كل شخص إيجاد التوازن المناسب وفقاً لأولوياته ونمط حياته.",
  },
  {
    title: "Le bénévolat, un engagement citoyen",
    text: "Le bénévolat occupe une place importante dans la société. De nombreuses associations reposent sur l'engagement de volontaires qui consacrent leur temps à des causes variées. Que ce soit pour aider les plus démunis, protéger l'environnement ou accompagner les jeunes, chaque action compte. Au-delà de l'utilité collective, le bénévolat procure une satisfaction personnelle. Il permet de rencontrer des gens d'horizons différents et de développer de nouvelles compétences. S'engager, c'est aussi donner un sens à son temps libre tout en contribuant au bien commun.",
    translation: "Volunteering occupies an important place in society. Many associations rely on the commitment of volunteers who dedicate their time to various causes. Whether helping the most disadvantaged, protecting the environment, or supporting young people, every action counts. Beyond collective usefulness, volunteering provides personal satisfaction. It allows meeting people from different backgrounds and developing new skills. Committing is also giving meaning to one's free time while contributing to the common good.",
    arTranslation: "التطوع يحتل مكانة مهمة في المجتمع. تعتمد العديد من الجمعيات على التزام المتطوعين الذين يكرسون وقتهم لأسباب متنوعة. سواء لمساعدة الفقراء، أو حماية البيئة، أو دعم الشباب، فإن كل فعل يهم. وراء النفع الجماعي، يُقدّم التطوع رضاً شخصياً. يتيح لقاء أشخاص من خلفيات مختلفة وتطوير مهارات جديدة. الالتزام يعني أيضاً إعطاء معنى لوقت الفراغ مع المساهمة في الصالح العام.",
  },
];

const B2_TEXTS: ReadingText[] = [
  {
    title: "Les enjeux de la mondialisation",
    text: "La mondialisation constitue l'un des phénomènes les plus marquants de notre époque. Elle a bouleversé les équilibres économiques, redéfini les échanges culturels et transformé nos modes de vie. Si elle a permis une croissance sans précédent et un accès élargi aux biens, elle n'en est pas moins contestée. Ses détracteurs lui reprochent de creuser les inégalités et de menacer les identités locales. Il convient néanmoins de nuancer ce constat : la mondialisation n'est ni entièrement bénéfique, ni foncièrement néfaste. Tout dépend de la manière dont elle est régulée et des politiques qui l'accompagnent. Il incombe aux décideurs de veiller à ce que ses retombées profitent au plus grand nombre.",
    translation: "Globalization constitutes one of the most striking phenomena of our time. It has disrupted economic balances, redefined cultural exchanges, and transformed our lifestyles. If it has enabled unprecedented growth and broader access to goods, it is nonetheless contested. Its detractors accuse it of widening inequalities and threatening local identities. However, this observation should be nuanced: globalization is neither entirely beneficial nor fundamentally harmful. Everything depends on how it is regulated and the policies that accompany it. It is incumbent upon decision-makers to ensure that its benefits reach the greatest number.",
    arTranslation: "العولمة هي أحد أبرز ظواهر عصرنا. لقد أحدثت تغييرات جذرية في التوازنات الاقتصادية، وأعادت تعريف التبادلات الثقافية، وحولت أنماط حياتنا. إذا كانت قد أتاحت نمواً غير مسبوق ووصولاً أوسع للسلع، فإنها مع ذلك محل خلاف. يتهمها منتقدوها بعميق الفوارق وتهديد الهويات المحلية. ومع ذلك، ينبغي التخفيف من هذا التقييم: العولمة ليست مفيدة بالكامل ولا ضارة جوهرياً. يعتمد كل شيء على كيفية تنظيمها والسياسات المرافقة لها. يقع على المسؤولين ضمان أن تستفيد أكبر عدد من نتائجها.",
  },
  {
    title: "L'évolution des médias",
    text: "L'avènement du numérique a profondément bouleversé le paysage médiatique. Les supports traditionnels, tels que la presse écrite, ont dû se réinventer face à la concurrence d'Internet. L'information circule désormais à une vitesse fulgurante, portée par les réseaux sociaux. Cette instantanéité, si elle démocratise l'accès à l'information, n'est pas exempte de risques. La prolifération de fausses nouvelles, la mise en avant de contenus sensationnalistes et l'absence de vérification systématique posent un véritable défi démocratique. Il est devenu impératif de cultiver l'esprit critique et de privilégier des sources fiables. L'éducation aux médias s'avère plus que jamais indispensable.",
    translation: "The advent of digital technology has profoundly disrupted the media landscape. Traditional media, such as print press, have had to reinvent themselves in the face of Internet competition. Information now circulates at breakneck speed, carried by social networks. This instantaneity, while democratizing access to information, is not without risks. The proliferation of fake news, the promotion of sensationalist content, and the lack of systematic verification pose a genuine democratic challenge. It has become imperative to cultivate critical thinking and favor reliable sources. Media education is more indispensable than ever.",
    arTranslation: "قد أحدثت الرقمنة تغييراً جذرياً في المشهد الإعلامي. وسائل الإعلام التقليدية، مثل الصحافة المكتوبة، اضطرت لإعادة ابتكار نفسها في مواجهة منافسة الإنترنت. تدور المعلومات الآن بسرعة مذهلة، تحملها شبكات التواصل الاجتماعي. هذه اللحظية، رغم أنها تُسهّل الوصول إلى المعلومات، ليست خالية من المخاطر. انتشار الأخبار الكاذبة، وإبراز المحتوى الصادم، وعدم وجود التحقق المنظم يشكلان تحدياً ديمقراطياً حقيقياً. أصبح من الضروري تنمية الروح النقدية واعتماد مصادر موثوقة. تثقيف الإعلام يثبت أنه أكثر ضرورة من أي وقت مضى.",
  },
  {
    title: "La question du bonheur",
    text: "Qu'est-ce que le bonheur ? Cette question, philosophes et penseurs se la posent depuis des siècles. Certains y voient l'accomplissement de ses désirs, d'autres la sérénité de l'âme. Il n'existe pas de réponse universelle, car le bonheur est par essence subjectif. Néanmoins, des études convergent sur plusieurs points : l'importance des relations sociales, la gratification procurée par l'accomplissement personnel, et la capacité à savourer l'instant présent. À l'ère de la surconsommation, il est pertinent de s'interroger sur nos aspirations profondes. Peut-être conviendrait-il de se défaire de l'illusion que le bonheur s'acquiert, pour embrasser l'idée qu'il se cultive.",
    translation: "What is happiness? Philosophers and thinkers have been asking this question for centuries. Some see it as the fulfillment of one's desires, others as the serenity of the soul. There is no universal answer, for happiness is by essence subjective. Nevertheless, studies converge on several points: the importance of social relationships, the gratification provided by personal accomplishment, and the ability to savor the present moment. In the era of overconsumption, it is relevant to question our deep aspirations. Perhaps we should shed the illusion that happiness is acquired, to embrace the idea that it is cultivated.",
    arTranslation: "ما هو السعادة؟ يسأل الفلاسفة والمفكرون هذه השאלה منذ قرون. يراها البعض تحققاً لأمنياتهم، وآخرون راحة النفس. لا يوجد جواب شامل، فالسعادة بطبيعتها ذاتية. ومع ذلك، تتفق الدراسات على عدة نقاط: أهمية العلاقات الاجتماعية، والرضا الذي يوفره الإنجاز الشخصي، والقدرة على تذوق اللحظة الحالية. في عصر الاستهلاك المفرط، من المناسب التساؤل عن تطلعاتنا العميقة. ربما ينبغي التخلص من وهم أن السعادة تُكتسب، لتبني فكرة أنها تُزرع.",
  },
  {
    title: "L'art de la négociation",
    text: "La négociation est un art subtil qui requiert patience, écoute et stratégie. Bien loin de l'image caricaturale d'un affrontement, elle consiste en réalité à trouver un terrain d'entente mutuellement bénéfique. Les meilleurs négociateurs ne cherchent pas à écraser leur interlocuteur, mais à comprendre ses besoins et ses contraintes. Cette approche collaborative favorise des accords durables. Il est essentiel de préparer ses arguments, d'anticiper les objections et de rester maître de ses émotions. La confiance, qui se construit patiemment, demeure le socle de toute négociation fructueuse. Sans elle, aucun compromis ne saurait tenir dans la durée.",
    translation: "Negotiation is a subtle art that requires patience, listening, and strategy. Far from the caricature of a confrontation, it actually consists of finding common ground that is mutually beneficial. The best negotiators do not seek to crush their interlocutor, but to understand their needs and constraints. This collaborative approach favors lasting agreements. It is essential to prepare one's arguments, anticipate objections, and remain in control of one's emotions. Trust, which is built patiently, remains the foundation of any fruitful negotiation. Without it, no compromise can hold over time.",
    arTranslation: "المفاوضة فن راقٍ يتطلب الصبر والاستماع والاستراتيجية. بعيداً عن الصورة النمطية للمواجهة، تتضمن في الواقع إيجاد أرضية تفاهم تعود بالنفع على الطرفين. أفضل المفاوضين لا يسعون لقمع خصمهم، بل لفهم احتياجاته وقيوده. هذا النهج التعاوني يعزز الاتفاقيات الدائمة. من الأهمية بمكان تجهيز الحجج، والتنبؤ بالاعتراضات، والسيطرة على المشاعر. الثقة، التي تُبنى بصبر، تظل أساس كل مفاوضة ناجحة. بدونها، لا يمكن لأي تسوية أن تصمد مع مرور الوقت.",
  },
  {
    title: "Le patrimoine culturel",
    text: "Le patrimoine culturel, qu'il soit matériel ou immatériel, constitue le témoignage de notre histoire. Édifices, œuvres d'art, traditions, langues : autant de trésors qu'il est de notre devoir de préserver. Or, ce patrimoine est menacé, tant par l'urbanisation galopante que par l'uniformisation culturelle. Les pouvoirs publics ont pris conscience de l'urgence d'agir, mais les moyens alloués demeurent souvent insuffisants. Il incombe également à chaque citoyen de s'approprier cet héritage et de le transmettre aux générations futures. Car un peuple qui oublie son passé risque de perdre son identité. Préserver son patrimoine, c'est affirmer sa volonté de durer.",
    translation: "Cultural heritage, whether material or immatérial, constitutes the testimony of our history. Buildings, works of art, traditions, languages: so many treasures that it is our duty to preserve. Yet, this heritage is threatened, both by rampant urbanization and cultural standardization. Public authorities have become aware of the urgency to act, but the allocated means often remain insufficient. It is also incumbent upon each citizen to appropriate this heritage and transmit it to future generations. For a people who forget their past risks losing their identity. Preserving one's heritage is affirming one's will to endure.",
    arTranslation: "التراث الثقافي، سواء كان مادياً أو معنوياً، يشكل شاهداً على تاريخنا. المباني وأعمال الفن والتقاليد واللغات: كنوز يجب أن نحتفظ بها. ومع ذلك، هذا التراث مهدد، سواء من التوسع الحضري السريع أو التوحيد الثقافي. أدركت السلطات العامة ضرورة التدخل، لكن الوسائل المخصصة لا تزال غير كافية. يجب على كل مواطن أيضاً أن يستولي على هذا الميراث ويحتفظ به للأجيال القادمة. لأن شعباً ينسى ماضيه قد يفقد هويته. الحفاظ على تراثنا يعني تأكيد إرادتنا في الاستمرار.",
  },
];

export const LEVEL_TEXTS: Record<string, ReadingText[]> = {
  A1: A1_TEXTS,
  A2: A2_TEXTS,
  B1: B1_TEXTS,
  B2: B2_TEXTS,
};
