// Bilingual UI strings: English + Arabic (RTL)

export type UILang = "en" | "ar" | "pt" | "es" | "tr" | "ru" | "de";

export const RTL_LANGS: UILang[] = ["ar"];

export function isRTL(lang: UILang): boolean {
  return RTL_LANGS.includes(lang);
}

export const T = {
  // Auth
  login: { en: "Log In", ar: "تسجيل الدخول", pt: "Entrar", es: "Iniciar sesión", tr: "Giriş yap", ru: "Войти", de: "Anmelden" },
  signup: { en: "Sign Up", ar: "إنشاء حساب", pt: "Cadastrar-se", es: "Registrarse", tr: "Kayıt ol", ru: "Зарегистрироваться", de: "Registrieren" },
  logout: { en: "Log Out", ar: "تسجيل الخروج", pt: "Sair", es: "Cerrar sesión", tr: "Çıkış yap", ru: "Выйти", de: "Abmelden" },
  email: { en: "Email", ar: "البريد الإلكتروني", pt: "E-mail", es: "Correo electrónico", tr: "E-posta", ru: "Электронная почта", de: "E-Mail" },
  password: { en: "Password", ar: "كلمة المرور", pt: "Senha", es: "Contraseña", tr: "Şifre", ru: "Пароль", de: "Passwort" },
  confirmPassword: { en: "Confirm Password", ar: "تأكيد كلمة المرور", pt: "Confirmar Senha", es: "Confirmar contraseña", tr: "Şifreyi onayla", ru: "Подтвердите пароль", de: "Passwort bestätigen" },
  displayName: { en: "Display Name", ar: "الاسم", pt: "Nome de Exibição", es: "Nombre para mostrar", tr: "Görünen ad", ru: "Отображаемое имя", de: "Anzeigename" },
  forgotPassword: { en: "Forgot password?", ar: "نسيت كلمة المرور؟", pt: "Esqueceu a senha?", es: "¿Olvidaste tu contraseña?", tr: "Şifreni mi unuttun?", ru: "Забыли пароль?", de: "Passwort vergessen?" },
  sendReset: { en: "Send Reset Email", ar: "إرسال رابط إعادة التعيين", pt: "Enviar E-mail de Redefinição", es: "Enviar correo de restablecimiento", tr: "Sıfırlama e-postası gönder", ru: "Отправить письмо для сброса", de: "Reset-E-Mail senden" },
  resetSent: { en: "Check your email for the reset link.", ar: "تحقق من بريدك الإلكتروني للحصول على رابط إعادة التعيين.", pt: "Verifique seu e-mail para o link de redefinição.", es: "Revisa tu correo electrónico para el enlace de restablecimiento.", tr: "Sıfırlama bağlantısı için e-postanı kontrol et.", ru: "Проверьте электронную почту для ссылки сброса.", de: "Prüfe deine E-Mail für den Reset-Link." },
  noAccount: { en: "Don't have an account?", ar: "ليس لديك حساب؟", pt: "Não tem uma conta?", es: "¿No tienes una cuenta?", tr: "Hesabın yok mu?", ru: "Нет аккаунта?", de: "Noch kein Konto?" },
  haveAccount: { en: "Already have an account?", ar: "هل لديك حساب بالفعل؟", pt: "Já tem uma conta?", es: "¿Ya tienes una cuenta?", tr: "Zaten hesabın var mı?", ru: "Уже есть аккаунт?", de: "Bereits ein Konto?" },
  verifyEmail: { en: "Check your email to confirm your account.", ar: "تحقق من بريدك الإلكتروني لتأكيد حسابك.", pt: "Verifique seu e-mail para confirmar sua conta.", es: "Revisa tu correo electrónico para confirmar tu cuenta.", tr: "Hesabını onaylamak için e-postanı kontrol et.", ru: "Проверьте электронную почту для подтверждения аккаунта.", de: "Prüfe deine E-Mail, um dein Konto zu bestätigen." },
  passwordMismatch: { en: "Passwords do not match.", ar: "كلمتا المرور غير متطابقتين.", pt: "As senhas não coincidem.", es: "Las contraseñas no coinciden.", tr: "Şifreler eşleşmiyor.", ru: "Пароли не совпадают.", de: "Passwörter stimmen nicht überein." },
  weakPassword: { en: "Password must be at least 8 characters.", ar: "يجب أن تكون كلمة المرور 8 أحرف على الأقل.", pt: "A senha deve ter pelo menos 8 caracteres.", es: "La contraseña debe tener al menos 8 caracteres.", tr: "Şifre en az 8 karakter olmalı.", ru: "Пароль должен содержать минимум 8 символов.", de: "Passwort muss mindestens 8 Zeichen lang sein." },

  // Navigation
  back: { en: "Back", ar: "رجوع", pt: "Voltar", es: "Volver", tr: "Geri", ru: "Назад", de: "Zurück" },
  home: { en: "Home", ar: "الرئيسية", pt: "Início", es: "Inicio", tr: "Ana sayfa", ru: "Главная", de: "Startseite" },
  profile: { en: "Profile", ar: "الملف الشخصي", pt: "Perfil", es: "Perfil", tr: "Profil", ru: "Профиль", de: "Profil" },
  settings: { en: "Settings", ar: "الإعدادات", pt: "Configurações", es: "Configuración", tr: "Ayarlar", ru: "Настройки", de: "Einstellungen" },
  save: { en: "Save", ar: "حفظ", pt: "Salvar", es: "Guardar", tr: "Kaydet", ru: "Сохранить", de: "Speichern" },
  saved: { en: "Saved!", ar: "تم الحفظ!", pt: "Salvo!", es: "¡Guardado!", tr: "Kaydedildi!", ru: "Сохранено!", de: "Gespeichert!" },

  // Languages
  learningLanguage: { en: "Learning Language", ar: "لغة التعلم", pt: "Idioma de Aprendizado", es: "Idioma de aprendizaje", tr: "Öğrenim dili", ru: "Изучаемый язык", de: "Lernsprache" },
  french: { en: "French", ar: "الفرنسية", pt: "Francês", es: "Francés", tr: "Fransızca", ru: "Французский", de: "Französisch" },
  arabic: { en: "Arabic", ar: "العربية", pt: "Árabe", es: "Árabe", tr: "Arapça", ru: "Арабский", de: "Arabisch" },
  german: { en: "German", ar: "الألمانية", pt: "Alemão", es: "Alemán", tr: "Almanca", ru: "Немецкий", de: "Deutsch" },
  spanish: { en: "Spanish", ar: "الإسبانية", pt: "Espanhol", es: "Español", tr: "İspanyolca", ru: "Испанский", de: "Spanisch" },
  english: { en: "English", ar: "الإنجليزية", pt: "Inglês", es: "Inglés", tr: "İngilizce", ru: "Английский", de: "Englisch" },
  uiLanguage: { en: "Interface Language", ar: "لغة الواجهة", pt: "Idioma da Interface", es: "Idioma de la interfaz", tr: "Arayüz dili", ru: "Язык интерфейса", de: "Oberflächensprache" },

  // Home screen
  appTitle: { en: "Rixora", ar: "ريكسورا", pt: "Rixora", es: "Rixora", tr: "Rixora", ru: "Rixora", de: "Rixora" },
  appSubtitle: { en: "One app. Every language.", ar: "تطبيق واحد. كل اللغات.", pt: "Um aplicativo. Todos os idiomas.", es: "Una aplicación. Todos los idiomas.", tr: "Tek uygulama. Her dil.", ru: "Одно приложение. Все языки.", de: "Eine App. Alle Sprachen." },
  yourProgress: { en: "Your Progress", ar: "تقدمك", pt: "Seu Progresso", es: "Tu progreso", tr: "İlerlemen", ru: "Ваш прогресс", de: "Dein Fortschritt" },
  streak: { en: "Day Streak", ar: "أيام متواصلة", pt: "Sequência de Dias", es: "Racha de días", tr: "Gün serisi", ru: "Серия дней", de: "Tage-Serie" },
  totalXP: { en: "Total XP", ar: "مجموع النقاط", pt: "XP Total", es: "XP total", tr: "Toplam XP", ru: "Общий XP", de: "Gesamt-XP" },
  lessonsComplete: { en: "Lessons Complete", ar: "الدروس المكتملة", pt: "Lições Completas", es: "Lecciones completadas", tr: "Tamamlanan dersler", ru: "Завершённые уроки", de: "Abgeschlossene Lektionen" },
  sections: { en: "Sections", ar: "الأقسام", pt: "Seções", es: "Secciones", tr: "Bölümler", ru: "Разделы", de: "Abschnitte" },
  badges: { en: "Badges", ar: "الشارات", pt: "Distintivos", es: "Insignias", tr: "Rozetler", ru: "Значки", de: "Abzeichen" },
  noBadges: { en: "Complete stages to earn badges!", ar: "أكمل المراحل لكسب الشارات!", pt: "Complete etapas para ganhar distintivos!", es: "¡Completa etapas para ganar insignias!", tr: "Rozet kazanmak için aşamaları tamamla!", ru: "Завершайте этапы, чтобы получить значки!", de: "Schließe Phasen ab, um Abzeichen zu verdienen!" },

  // Lesson / stage
  level: { en: "Level", ar: "المستوى", pt: "Nível", es: "Nivel", tr: "Seviye", ru: "Уровень", de: "Stufe" },
  stage: { en: "Stage", ar: "المرحلة", pt: "Etapa", es: "Etapa", tr: "Aşama", ru: "Этап", de: "Phase" },
  score: { en: "Score", ar: "النتيجة", pt: "Pontuação", es: "Puntuación", tr: "Puan", ru: "Очки", de: "Punktzahl" },
  check: { en: "Check", ar: "تحقق", pt: "Verificar", es: "Verificar", tr: "Kontrol et", ru: "Проверить", de: "Prüfen" },
  next: { en: "Next", ar: "التالي", pt: "Próximo", es: "Siguiente", tr: "İleri", ru: "Далее", de: "Weiter" },
  finish: { en: "Finish", ar: "إنهاء", pt: "Finalizar", es: "Finalizar", tr: "Bitir", ru: "Завершить", de: "Beenden" },
  correct: { en: "Correct!", ar: "صحيح!", pt: "Correto!", es: "¡Correcto!", tr: "Doğru!", ru: "Правильно!", de: "Richtig!" },
  correctCount: { en: "correct", ar: "صحيح", pt: "correto", es: "correcto", tr: "doğru", ru: "правильно", de: "richtig" },
  wrong: { en: "Not quite.", ar: "ليس صحيحاً تماماً.", pt: "Não exatamente.", es: "No exactamente.", tr: "Tam değil.", ru: "Не совсем.", de: "Nicht ganz." },
  hint: { en: "Show Hint", ar: "عرض تلميح", pt: "Mostrar Dica", es: "Mostrar pista", tr: "İpucu göster", ru: "Показать подсказку", de: "Hinweis zeigen" },
  hideHint: { en: "Hide Hint", ar: "إخفاء التلميح", pt: "Ocultar Dica", es: "Ocultar pista", tr: "İpucu gizle", ru: "Скрыть подсказку", de: "Hinweis verstecken" },
  listen: { en: "Listen", ar: "استمع", pt: "Ouvir", es: "Escuchar", tr: "Dinle", ru: "Слушать", de: "Zuhören" },
  listenAgain: { en: "Listen again", ar: "استمع مرة أخرى", pt: "Ouvir novamente", es: "Escuchar de nuevo", tr: "Tekrar dinle", ru: "Прослушать снова", de: "Erneut anhören" },
  playAll: { en: "Play all", ar: "تشغيل الكل", pt: "Reproduzir tudo", es: "Reproducir todo", tr: "Tümünü oynat", ru: "Воспроизвести все", de: "Alle abspielen" },
  translate: { en: "Translate", ar: "ترجمة", pt: "Traduzir", es: "Traducir", tr: "Çevir", ru: "Перевести", de: "Übersetzen" },
  hide: { en: "Hide", ar: "إخفاء", pt: "Ocultar", es: "Ocultar", tr: "Gizle", ru: "Скрыть", de: "Verstecken" },
  typeHere: { en: "Type in French…", ar: "اكتب بالعربية…", pt: "Digite em francês…", es: "Escribe en francés…", tr: "Fransızca yaz…", ru: "Пишите на французском…", de: "Tippe auf Französisch…" },
  typeReply: { en: "Type your reply in French…", ar: "اكتب ردك بالعربية…", pt: "Digite sua resposta em francês…", es: "Escribe tu respuesta en francés…", tr: "Yanıtını Fransızca yaz…", ru: "Напишите ответ на французском…", de: "Tippe deine Antwort auf Französisch…" },
  theySay: { en: "They say", ar: "يقولون", pt: "Eles dizem", es: "Ellos dicen", tr: "Onlar diyor", ru: "Они говорят", de: "Sie sagen" },
  yourReply: { en: "Your reply", ar: "ردك", pt: "Sua resposta", es: "Tu respuesta", tr: "Yanıtın", ru: "Ваш ответ", de: "Deine Antwort" },
  modelReply: { en: "Model reply", ar: "الرد النموذجي", pt: "Resposta modelo", es: "Respuesta modelo", tr: "Örnek yanıt", ru: "Эталонный ответ", de: "Musterantwort" },
  otherReplies: { en: "Other natural replies", ar: "ردود طبيعية أخرى", pt: "Outras respostas naturais", es: "Otras respuestas naturales", tr: "Diğer doğal yanıtlar", ru: "Другие естественные ответы", de: "Weitere natürliche Antworten" },
  note: { en: "Note", ar: "ملاحظة", pt: "Nota", es: "Nota", tr: "Not", ru: "Примечание", de: "Hinweis" },
  situation: { en: "Situation", ar: "الموقف", pt: "Situação", es: "Situación", tr: "Durum", ru: "Ситуация", de: "Situation" },
  culturalNote: { en: "Cultural Note", ar: "ملاحظة ثقافية", pt: "Nota Cultural", es: "Nota cultural", tr: "Kültürel not", ru: "Культурное примечание", de: "Kultureller Hinweis" },
  nextExchange: { en: "Next exchange", ar: "المحادثة التالية", pt: "Próxima troca", es: "Siguiente intercambio", tr: "Sonraki konuşma", ru: "Следующий обмен", de: "Nächster Austausch" },
  nextLine: { en: "Next line", ar: "السطر التالي", pt: "Próxima linha", es: "Siguiente línea", tr: "Sonraki satır", ru: "Следующая строка", de: "Nächste Zeile" },
  correctSentence: { en: "Correct sentence", ar: "الجملة الصحيحة", pt: "Frase correta", es: "Frase correcta", tr: "Doğru cümle", ru: "Правильное предложение", de: "Richtiger Satz" },
  youTyped: { en: "You typed", ar: "كتبت", pt: "Você digitou", es: "Tú escribiste", tr: "Yazdın", ru: "Вы написали", de: "Du hast getippt" },
  xpGained: { en: "+10 XP", ar: "+١٠ نقطة", pt: "+10 XP", es: "+10 XP", tr: "+10 XP", ru: "+10 XP", de: "+10 XP" },
  seeWordAbove: { en: "Not quite — see the word above.", ar: "ليس صحيحاً — انظر الكلمة أعلاه.", pt: "Não exatamente — veja a palavra acima.", es: "No exactamente — mira la palabra de arriba.", tr: "Tam değil — yukarıdaki kelimeye bak.", ru: "Не совсем — посмотрите слово выше.", de: "Nicht ganz — siehe das Wort oben." },

  // Lesson complete
  lessonComplete: { en: "Lesson Complete!", ar: "اكتمل الدرس!", pt: "Lição Completa!", es: "¡Lección completada!", tr: "Ders tamamlandı!", ru: "Урок завершён!", de: "Lektion abgeschlossen!" },
  perfectScore: { en: "Perfect score!", ar: "نتيجة مثالية!", pt: "Pontuação perfeita!", es: "¡Puntuación perfecta!", tr: "Mükemmel puan!", ru: "Идеальный результат!", de: "Perfekte Punktzahl!" },
  keepPracticing: { en: "Keep practising to improve.", ar: "واصل التدريب للتحسن.", pt: "Continue praticando para melhorar.", es: "Sigue practicando para mejorar.", tr: "İyileşmek için pratik yapmaya devam et.", ru: "Продолжайте практиковаться для улучшения.", de: "Übe weiter, um dich zu verbessern." },
  tryAgain: { en: "Try Again", ar: "حاول مجدداً", pt: "Tentar Novamente", es: "Intentar de nuevo", tr: "Tekrar dene", ru: "Попробовать снова", de: "Erneut versuchen" },
  continueBtn: { en: "Continue", ar: "متابعة", pt: "Continuar", es: "Continuar", tr: "Devam et", ru: "Продолжить", de: "Weiter" },

  // Level labels
  beginner: { en: "Beginner", ar: "مبتدئ", pt: "Iniciante", es: "Principiante", tr: "Başlangıç", ru: "Начинающий", de: "Anfänger" },
  elementary: { en: "Elementary", ar: "أساسي", pt: "Básico", es: "Básico", tr: "Temel", ru: "Базовый", de: "Grundstufe" },
  intermediate: { en: "Intermediate", ar: "متوسط", pt: "Intermediário", es: "Intermedio", tr: "Orta", ru: "Средний", de: "Mittelstufe" },
  upperIntermediate: { en: "Upper-Intermediate", ar: "متقدم", pt: "Avançado", es: "Avanzado", tr: "İleri", ru: "Продвинутый", de: "Oberstufe" },

  // XP titles
  novice: { en: "Novice", ar: "مبتدئ", pt: "Novato", es: "Novato", tr: "Yeni başlayan", ru: "Новичок", de: "Neuling" },
  apprentice: { en: "Apprentice", ar: "متدرب", pt: "Aprendiz", es: "Aprendiz", tr: "Çırak", ru: "Ученик", de: "Lehrling" },
  scholar: { en: "Scholar", ar: "متعلم", pt: "Estudioso", es: "Estudioso", tr: "Bilgin", ru: "Учёный", de: "Gelehrter" },
  expert: { en: "Expert", ar: "خبير", pt: "Especialista", es: "Experto", tr: "Uzman", ru: "Эксперт", de: "Experte" },
  master: { en: "Master", ar: "متقن", pt: "Mestre", es: "Maestro", tr: "Usta", ru: "Мастер", de: "Meister" },

  // Section names
  sectionWords: { en: "Words", ar: "الكلمات", pt: "Palavras", es: "Palabras", tr: "Kelimeler", ru: "Слова", de: "Wörter" },
  sectionSentences: { en: "Sentences", ar: "الجمل", pt: "Frases", es: "Frases", tr: "Cümleler", ru: "Предложения", de: "Sätze" },
  sectionSyllables: { en: "Syllables", ar: "المقطعات الصوتية", pt: "Sílabas", es: "Sílabas", tr: "Heceler", ru: "Слоги", de: "Silben" },
  sectionReading: { en: "Reading & Pronunciation", ar: "القراءة والنطق", pt: "Leitura e Pronúncia", es: "Lectura y pronunciación", tr: "Okuma ve telaffuz", ru: "Чтение и произношение", de: "Lesen und Aussprache" },
  sectionWritten: { en: "Spoken to Written", ar: "من الكلام إلى الكتابة", pt: "Oral para Escrito", es: "Oral a escrito", tr: "Sözlüden yazılıya", ru: "Устная к письменной", de: "Gesprochen zu geschrieben" },

  // Section descriptions
  descWords: { en: "Copy French words with articles — build vocabulary and gender awareness.", ar: "انسخ الكلمات الفرنسية مع أدوات التعريف — بناء المفردات والوعي بالجنس.", pt: "Copie palavras francesas com artigos — construa vocabulário e consciência de gênero.", es: "Copia palabras francesas con artículos — construye vocabulario y conciencia de género.", tr: "Artikelli Fransız kelimeleri kopyala — kelime bilgisi ve cinsiyet farkındalığı geliştir.", ru: "Копируйте французские слова с артиклями — развивайте словарный запас и понимание рода.", de: "Kopiere französische Wörter mit Artikeln — baue Wortschatz und Genusbewusstsein auf." },
  descSentences: { en: "Copy full French sentences drawn from real conversations.", ar: "انسخ الجمل الفرنسية الكاملة المأخوذة من محادثات حقيقية.", pt: "Copie frases francesas completas tiradas de conversas reais.", es: "Copia frases francesas completas sacadas de conversaciones reales.", tr: "Gerçek konuşmalardan tam Fransız cümleleri kopyala.", ru: "Копируйте полные французские предложения из реальных разговоров.", de: "Kopiere vollständige französische Sätze aus echten Gesprächen." },
  descSyllables: { en: "Drill consonant + vowel combinations — build foundational reading and writing mechanics.", ar: "تدريب تركيبات الساكن + الحركة — بناء ميكانيكيات القراءة والكتابة الأساسية.", pt: "Pratique combinações de consoante + vocal — construa mecânicas fundamentais de leitura e escrita.", es: "Practica combinaciones de consonante + vocal — construye mecánicas fundamentales de lectura y escritura.", tr: "Ünsüz + ünlü kombinasyonlarını çalış — temel okuma ve yazma becerilerini geliştir.", ru: "Практикуйте комбинации согласных + гласных — осваивайте основы чтения и письма.", de: "Übe Konsonant + Vokal Kombinationen — baue grundlegende Lese- und Schreibfähigkeiten auf." },
  descReading: { en: "Read the full text, click words for pronunciation, then type each sentence.", ar: "اقرأ النص كاملاً، انقر على الكلمات للنطق، ثم اكتب كل جملة.", pt: "Leia o texto completo, clique nas palavras para pronúncia, depois digite cada frase.", es: "Lee el texto completo, haz clic en las palabras para la pronunciación, luego escribe cada frase.", tr: "Tam metni oku, telaffuz için kelimelere tıkla, sonra her cümleyi yaz.", ru: "Прочитайте весь текст, нажмите на слова для произношения, затем напишите каждое предложение.", de: "Lies den gesamten Text, klicke auf Wörter für die Aussprache, dann tippe jeden Satz." },
  descWritten: { en: "Convert casual spoken French into correct formal writing — master the gap between speech and text.", ar: "تحويل الكلام اليومي إلى الكتابة الرسمية الصحيحة — إتقان الفرق بين الكلام والكتابة.", pt: "Converta o francês falado informal em escrita formal correta — domine a diferença entre fala e texto.", es: "Convierte el francés hablado informal en escritura formal correcta — domina la diferencia entre habla y texto.", tr: "Günlük Fransızca konuşmayı doğru resmi yazına dönüştür — konuşma ve yazı arasındaki farkı öğren.", ru: "Преобразуйте разговорный французский в правильную письменную форму — освойте разницу между речью и текстом.", de: "Wandle umgangssprachliches Französisch in korrektes formelles Schreiben um — meistere den Unterschied zwischen Sprache und Text." },
  sectionPhonics: { en: "Phonics", ar: "قواعد النطق", pt: "Fonética", es: "Fonética", tr: "Fonik", ru: "Фонетика", de: "Phonetik" },
  descPhonics: { en: "Learn how letter combinations create special sounds — master pronunciation rules for each language.", ar: "تعلم كيف تُنشئ مجموعات الحروف أصواتًا خاصة — أتقن قواعد النطق لكل لغة.", pt: "Aprenda como combinações de letras criam sons especiais — domine as regras de pronúncia de cada idioma.", es: "Aprende cómo las combinaciones de letras crean sonidos especiales — domina las reglas de pronunciación de cada idioma.", tr: "Harf kombinasyonlarının nasıl özel sesler oluşturduğunu öğren — her dilin telaffuz kurallarını öğren.", ru: "Узнайте, как буквенные сочетания создают особые звуки — освойте правила произношения каждого языка.", de: "Lerne, wie Buchstabenkombinationen besondere Laute erzeugen — meistere die Ausspracheregeln jeder Sprache." },
  phonicsCombo: { en: "Letter group", ar: "مجموعة الحروف", pt: "Grupo de letras", es: "Grupo de letras", tr: "Harf grubu", ru: "Группа букв", de: "Buchstabengruppe" },
  phonicsPronunciation: { en: "Sounds like", ar: "ينطق مثل", pt: "Soa como", es: "Suena como", tr: "Şöyle seslenir", ru: "Звучит как", de: "Klingt wie" },
  phonicsHearFull: { en: "Hear the full word", ar: "استمع للكلمة الكاملة", pt: "Ouça a palavra completa", es: "Escucha la palabra completa", tr: "Tam kelimeyi dinle", ru: "Прослушайте слово целиком", de: "Höre das ganze Wort" },
  phonicsHearCombo: { en: "Hear the combination", ar: "استمع للمجموعة", pt: "Ouça a combinação", es: "Escucha la combinación", tr: "Kombinasyonu dinle", ru: "Прослушайте сочетание", de: "Höre die Kombination" },
  phonicsStepBefore: { en: "Part before", ar: "الجزء السابق", pt: "Parte anterior", es: "Parte anterior", tr: "Önceki kısım", ru: "Часть до", de: "Teil davor" },
  phonicsStepCombo: { en: "The combination", ar: "المجموعة", pt: "A combinação", es: "La combinación", tr: "Kombinasyon", ru: "Сочетание", de: "Die Kombination" },
  phonicsStepAfter: { en: "Part after", ar: "الجزء اللاحق", pt: "Parte depois", es: "Parte después", tr: "Sonraki kısım", ru: "Часть после", de: "Teil danach" },
  phonicsStepFull: { en: "Full word", ar: "الكلمة الكاملة", pt: "Palavra completa", es: "Palabra completa", tr: "Tam kelime", ru: "Всё слово", de: "Ganzes Wort" },
  phonicsListenPhase: { en: "Listen", ar: "استمع", pt: "Ouvir", es: "Escuchar", tr: "Dinle", ru: "Слушать", de: "Zuhören" },
  phonicsMcqPhase: { en: "Pick the word", ar: "اختر الكلمة", pt: "Escolha a palavra", es: "Elige la palabra", tr: "Kelimeyi seç", ru: "Выберите слово", de: "Wort wählen" },
  phonicsWritePhase: { en: "Type it", ar: "اكتبها", pt: "Digite", es: "Escríbelo", tr: "Yaz", ru: "Напишите", de: "Tippe es" },
  phonicsPickCorrect: { en: "Which word has this sound?", ar: "أي كلمة تحتوي على هذا الصوت؟", pt: "Qual palavra tem este som?", es: "¿Qué palabra tiene este sonido?", tr: "Bu sese sahip kelime hangisi?", ru: "Какое слово содержит этот звук?", de: "Welches Wort hat diesen Laut?" },
  phonicsCorrect: { en: "Correct!", ar: "صحيح!", pt: "Correto!", es: "¡Correcto!", tr: "Doğru!", ru: "Правильно!", de: "Richtig!" },
  phonicsWrong: { en: "Not quite", ar: "ليس تماماً", pt: "Não exatamente", es: "No exactamente", tr: "Tam değil", ru: "Не совсем", de: "Nicht ganz" },
  phonicsTypeWhatYouHear: { en: "Type what you hear", ar: "اكتب ما تسمعه", pt: "Digite o que ouvir", es: "Escribe lo que escuches", tr: "Duyduğunu yaz", ru: "Напишите, что услышите", de: "Tippe, was du hörst" },

  // Profile page
  editProfile: { en: "Edit Profile", ar: "تعديل الملف الشخصي", pt: "Editar Perfil", es: "Editar perfil", tr: "Profili düzenle", ru: "Редактировать профиль", de: "Profil bearbeiten" },
  memberSince: { en: "Member since", ar: "عضو منذ", pt: "Membro desde", es: "Miembro desde", tr: "Üyelik tarihi", ru: "Участник с", de: "Mitglied seit" },
  learningProgress: { en: "Learning Progress", ar: "تقدم التعلم", pt: "Progresso de Aprendizado", es: "Progreso de aprendizaje", tr: "Öğrenim ilerlemesi", ru: "Прогресс обучения", de: "Lernfortschritt" },
  stagesCompleted: { en: "Stages completed", ar: "المراحل المكتملة", pt: "Etapas completas", es: "Etapas completadas", tr: "Tamamlanan aşamalar", ru: "Завершённые этапы", de: "Abgeschlossene Phasen" },
  currentLevel: { en: "Current Level", ar: "المستوى الحالي", pt: "Nível Atual", es: "Nivel actual", tr: "Mevcut seviye", ru: "Текущий уровень", de: "Aktuelle Stufe" },
  accountInfo: { en: "Account", ar: "الحساب", pt: "Conta", es: "Cuenta", tr: "Hesap", ru: "Аккаунт", de: "Konto" },
  preferences: { en: "Preferences", ar: "التفضيلات", pt: "Preferências", es: "Preferencias", tr: "Tercihler", ru: "Настройки", de: "Einstellungen" },
  newBadge: { en: "New Badge!", ar: "شارة جديدة!", pt: "Novo Distintivo!", es: "¡Nueva insignia!", tr: "Yeni rozet!", ru: "Новый значок!", de: "Neues Abzeichen!" },
  dismiss: { en: "Dismiss", ar: "إغلاق", pt: "Dispensar", es: "Descartar", tr: "Kapat", ru: "Закрыть", de: "Schließen" },
  yourCompanion: { en: "Your Companion", ar: "رفيقك", pt: "Seu Companheiro", es: "Tu compañero", tr: "Yoldaşın", ru: "Ваш компаньон", de: "Dein Begleiter" },
  masteryOverview: { en: "Mastery Overview", ar: "ملخص الإتقان", pt: "Visão Geral do Domínio", es: "Resumen de dominio", tr: "Hakimiyet özeti", ru: "Обзор освоения", de: "Beherrschungsübersicht" },
  words: { en: "Words", ar: "الكلمات", pt: "Palavras", es: "Palabras", tr: "Kelimeler", ru: "Слова", de: "Wörter" },
  sentences: { en: "Sentences", ar: "الجمل", pt: "Frases", es: "Frases", tr: "Cümleler", ru: "Предложения", de: "Sätze" },
  allMastered: { en: "all mastered!", ar: "all mastered!", pt: "tudo dominado!", es: "¡todo dominado!", tr: "hepsi hakimiyet altında!", ru: "всё освоено!", de: "alles beherrscht!" },
  needPractice: { en: "need practice", ar: "تحتاج مراجعة", pt: "precisa de prática", es: "necesita práctica", tr: "pratik gerekiyor", ru: "нужна практика", de: "übung nötig" },

  // Grammar / pronunciation / verb UI
  lesson: { en: "Lesson", ar: "الدرس", pt: "Lição", es: "Lección", tr: "Ders", ru: "Урок", de: "Lektion" },
  lessonOf: { en: "of", ar: "من", pt: "de", es: "de", tr: "/", ru: "из", de: "von" },
  exercise: { en: "Exercise", ar: "تمرين", pt: "Exercício", es: "Ejercicio", tr: "Alıştırma", ru: "Упражнение", de: "Übung" },
  explanation: { en: "Explanation", ar: "الشرح", pt: "Explicação", es: "Explicación", tr: "Açıklama", ru: "Объяснение", de: "Erklärung" },
  examples: { en: "Examples", ar: "الأمثلة", pt: "Exemplos", es: "Ejemplos", tr: "Örnekler", ru: "Примеры", de: "Beispiele" },
  silentLetters: { en: "Silent Letters", ar: "الحروف الصامتة", pt: "Letras Silenciosas", es: "Letras silenciosas", tr: "Sessiz harfler", ru: "Немые буквы", de: "Stumme Buchstaben" },
  letterCombos: { en: "Letter Combinations", ar: "مجموعات الحروف", pt: "Combinações de Letras", es: "Combinaciones de letras", tr: "Harf kombinasyonları", ru: "Буквенные сочетания", de: "Buchstabenkombinationen" },
  conjugationTable: { en: "Conjugation Table", ar: "جدول التصريف", pt: "Tabela de Conjugação", es: "Tabla de conjugación", tr: "Çekim tablosu", ru: "Таблица спряжения", de: "Konjugationstabelle" },
  tense: { en: "Tense", ar: "الزمن", pt: "Tempo", es: "Tiempo", tr: "Zaman", ru: "Время", de: "Tempus" },
  affirmative: { en: "Affirmative", ar: "الإثبات", pt: "Afirmativo", es: "Afirmativo", tr: "Olumlu", ru: "Утвердительное", de: "Aussageform" },
  negative: { en: "Negative", ar: "النفي", pt: "Negativo", es: "Negativo", tr: "Olumsuz", ru: "Отрицательное", de: "Verneinungsform" },
  fillBlank: { en: "Fill in the blank", ar: "أكمل الفراغ", pt: "Preencha o espaço", es: "Rellena el espacio", tr: "Boşluğu doldur", ru: "Заполните пропуск", de: "Lücke ausfüllen" },
  chooseCorrect: { en: "Choose the correct answer", ar: "اختر الإجابة الصحيحة", pt: "Escolha a resposta correta", es: "Elige la respuesta correcta", tr: "Doğru cevabı seç", ru: "Выберите правильный ответ", de: "Richtige Antwort wählen" },
  tapToHear: { en: "Tap to hear", ar: "انقر للاستماع", pt: "Toque para ouvir", es: "Toca para escuchar", tr: "Dinlemek için dokun", ru: "Нажмите, чтобы услышать", de: "Tippen zum Anhören" },
  showTable: { en: "Show table", ar: "عرض الجدول", pt: "Mostrar tabela", es: "Mostrar tabla", tr: "Tabloyu göster", ru: "Показать таблицу", de: "Tabelle anzeigen" },
  hideTable: { en: "Hide table", ar: "إخفاء الجدول", pt: "Ocultar tabela", es: "Ocultar tabla", tr: "Tabloyu gizle", ru: "Скрыть таблицу", de: "Tabelle verstecken" },
  startExercises: { en: "Start exercises", ar: "ابدأ التمارين", pt: "Iniciar exercícios", es: "Iniciar ejercicios", tr: "Alıştırmalara başla", ru: "Начать упражнения", de: "Übungen starten" },
  studyLesson: { en: "Study lesson", ar: "ادرس الدرس", pt: "Estudar lição", es: "Estudiar lección", tr: "Dersi çalış", ru: "Изучить урок", de: "Lektion lernen" },
  lessonStudied: { en: "Lesson studied!", ar: "تم دراسة الدرس!", pt: "Lição estudada!", es: "¡Lección estudiada!", tr: "Ders çalışıldı!", ru: "Урок изучен!", de: "Lektion gelernt!" },
  practiceNow: { en: "Practice now", ar: "تدرّب الآن", pt: "Praticar agora", es: "Practicar ahora", tr: "Şimdi pratik yap", ru: "Практиковаться сейчас", de: "Jetzt üben" },
  progress: { en: "Progress", ar: "التقدم", pt: "Progresso", es: "Progreso", tr: "İlerleme", ru: "Прогресс", de: "Fortschritt" },
  yourAnswer: { en: "Your answer", ar: "إجابتك", pt: "Sua resposta", es: "Tu respuesta", tr: "Cevabın", ru: "Ваш ответ", de: "Deine Antwort" },
  correctAnswer: { en: "Correct answer", ar: "الإجابة الصحيحة", pt: "Resposta correta", es: "Respuesta correcta", tr: "Doğru cevap", ru: "Правильный ответ", de: "Richtige Antwort" },
  skipped: { en: "Skipped", ar: "تم التخطي", pt: "Ignorado", es: "Omitido", tr: "Atlandı", ru: "Пропущено", de: "Übersprungen" },
  skip: { en: "Skip", ar: "تخطي", pt: "Ignorar", es: "Omitir", tr: "Atla", ru: "Пропустить", de: "Überspringen" },

  // Exercise UI strings
  targetWord: { en: "Target word", ar: "الكلمة المستهدفة", pt: "Palavra-alvo", es: "Palabra objetivo", tr: "Hedef kelime", ru: "Целевое слово", de: "Zielwort" },
  targetSentence: { en: "Target sentence", ar: "الجملة المستهدفة", pt: "Frase-alvo", es: "Frase objetivo", tr: "Hedef cümle", ru: "Целевое предложение", de: "Zielsatz" },
  frenchWord: { en: "French word", ar: "كلمة فرنسية", pt: "Palavra francesa", es: "Palabra francesa", tr: "Fransızca kelime", ru: "Французское слово", de: "Französisches Wort" },
  frenchSentence: { en: "French sentence", ar: "جملة فرنسية", pt: "Frase francesa", es: "Frase francesa", tr: "Fransızca cümle", ru: "Французское предложение", de: "Französischer Satz" },
  copyFrenchWord: { en: "Copy the French word exactly as shown above", ar: "انسخ الكلمة الفرنسية كما تظهر أعلاه بالضبط", pt: "Copie a palavra francesa exatamente como mostrado acima", es: "Copia la palabra francesa exactamente como se muestra arriba", tr: "Fransızca kelimeyi yukarıda gösterildiği gibi tam olarak kopyala", ru: "Скопируйте французское слово точно как показано выше", de: "Kopiere das französische Wort genau wie oben gezeigt" },
  copyFrenchSentence: { en: "Copy the French sentence exactly as shown above", ar: "انسخ الجملة الفرنسية كما تظهر أعلاه بالضبط", pt: "Copie a frase francesa exatamente como mostrada acima", es: "Copia la frase francesa exactamente como se muestra arriba", tr: "Fransızca cümleyi yukarıda gösterildiği gibi tam olarak kopyala", ru: "Скопируйте французское предложение точно как показано выше", de: "Kopiere den französischen Satz genau wie oben gezeigt" },
  copyFrenchText: { en: "Copy the full French text exactly as shown above", ar: "انسخ النص الفرنسي الكامل كما يظهر أعلاه بالضبط", pt: "Copie o texto francês completo exatamente como mostrado acima", es: "Copia el texto francés completo exactamente como se muestra arriba", tr: "Tam Fransızca metni yukarıda gösterildiği gibi tam olarak kopyala", ru: "Скопируйте весь французский текст точно как показано выше", de: "Kopiere den gesamten französischen Text genau wie oben gezeigt" },
  typeFrenchWord: { en: "Type the French word…", ar: "اكتب الكلمة الفرنسية…", pt: "Digite a palavra francesa…", es: "Escribe la palabra francesa…", tr: "Fransızca kelimeyi yaz…", ru: "Напишите французское слово…", de: "Tippe das französische Wort…" },
  typeFrenchSentence: { en: "Type the French sentence…", ar: "اكتب الجملة الفرنسية…", pt: "Digite a frase francesa…", es: "Escribe la frase francesa…", tr: "Fransızca cümleyi yaz…", ru: "Напишите французское предложение…", de: "Tippe den französischen Satz…" },
  typeFrenchText: { en: "Type the French text…", ar: "اكتب النص الفرنسي…", pt: "Digite o texto francês…", es: "Escribe el texto francés…", tr: "Fransızca metni yaz…", ru: "Напишите французский текст…", de: "Tippe den französischen Text…" },
  typeFrench: { en: "Type in French…", ar: "اكتب بالفرنسية…", pt: "Digite em francês…", es: "Escribe en francés…", tr: "Fransızca yaz…", ru: "Пишите на французском…", de: "Tippe auf Französisch…" },
  typeWhatYouHear: { en: "Type what you hear…", ar: "اكتب ما تسمعه…", pt: "Digite o que você ouve…", es: "Escribe lo que escuchas…", tr: "Duğunu yaz…", ru: "Напишите, что слышите…", de: "Tippe, was du hörst…" },
  typeYourAnswer: { en: "Type your answer…", ar: "اكتب إجابتك…", pt: "Digite sua resposta…", es: "Escribe tu respuesta…", tr: "Cevabını yaz…", ru: "Напишите ваш ответ…", de: "Tippe deine Antwort…" },
  typeYourReply: { en: "Type your reply in French…", ar: "اكتب ردك بالفرنسية…", pt: "Digite sua resposta em francês…", es: "Escribe tu respuesta en francés…", tr: "Yanıtını Fransızca yaz…", ru: "Напишите ответ на французском…", de: "Tippe deine Antwort auf Französisch…" },
  frenchPlaceholder: { en: "French…", ar: "فرنسية…", pt: "Francês…", es: "Francés…", tr: "Fransızca…", ru: "Французский…", de: "Französisch…" },
  spellingPlaceholder: { en: "Spelling…", ar: "الإملاء…", pt: "Ortografia…", es: "Ortografía…", tr: "Yazım…", ru: "Орфография…", de: "Rechtschreibung…" },
  phoneticPlaceholder: { en: "Phonetic notation…", ar: "الكتابة الصوتية…", pt: "Notação fonética…", es: "Notación fonética…", tr: "Fonetik gösterim…", ru: "Фонетическая запись…", de: "Phonetische Notation…" },
  typeVerbForm: { en: "Type the verb form…", ar: "اكتب صيغة الفعل…", pt: "Digite a forma do verbo…", es: "Escribe la forma del verbo…", tr: "Fiil formunu yaz…", ru: "Напишите форму глагола…", de: "Tippe die Verbform…" },
  correctPlusXp: { en: "Correct! +10 XP", ar: "صحيح! +١٠ نقطة", pt: "Correto! +10 XP", es: "¡Correcto! +10 XP", tr: "Doğru! +10 XP", ru: "Правильно! +10 XP", de: "Richtig! +10 XP" },
  answerLabel: { en: "Answer:", ar: "الإجابة:", pt: "Resposta:", es: "Respuesta:", tr: "Cevap:", ru: "Ответ:", de: "Antwort:" },
  continueToLesson: { en: "Continue to lesson →", ar: "انتقل إلى الدرس ←", pt: "Continuar para a lição →", es: "Continuar a la lección →", tr: "Derse devam et →", ru: "Перейти к уроку →", de: "Weiter zur Lektion →" },
  continueToConjugation: { en: "Continue to conjugation →", ar: "انتقل إلى التصريف ←", pt: "Continuar para a conjugação →", es: "Continuar a la conjugación →", tr: "Çekime devam et →", ru: "Перейти к спряжению →", de: "Weiter zur Konjugation →" },
  nextQuestion: { en: "Next question", ar: "السؤال التالي", pt: "Próxima pergunta", es: "Siguiente pregunta", tr: "Sonraki soru", ru: "Следующий вопрос", de: "Nächste Frage" },
  finishLesson: { en: "Finish lesson", ar: "إنهاء الدرس", pt: "Finalizar lição", es: "Finalizar lección", tr: "Dersi bitir", ru: "Завершить урок", de: "Lektion beenden" },
  karaoke: { en: "Karaoke", ar: "كاريوكي", pt: "Karaokê", es: "Karaoke", tr: "Karaoke", ru: "Караоке", de: "Karaoke" },
  wordByWord: { en: "Word by word", ar: "كلمة بكلمة", pt: "Palavra por palavra", es: "Palabra por palabra", tr: "Kelime kelime", ru: "Слово за словом", de: "Wort für Wort" },
  dictation: { en: "Dictation", ar: "إملاء", pt: "Ditado", es: "Dictado", tr: "Dikte", ru: "Диктант", de: "Diktat" },
  dictationSentenceOf: { en: "Dictation · sentence", ar: "إملاء · جملة", pt: "ditado · frase", es: "dictado · frase", tr: "dikte · cümle", ru: "диктант · предложение", de: "Diktat · Satz" },
  listenDictationInstructions: { en: "Listen to the sentence, then type exactly what you hear.", ar: "استمع إلى الجملة، ثم اكتب بالضبط ما تسمعه.", pt: "Ouça a frase, depois digite exatamente o que você ouve.", es: "Escucha la frase, luego escribe exactamente lo que escuchas.", tr: "Cümleyi dinle, sonra duyduğunu tam olarak yaz.", ru: "Прослушайте предложение, затем напишите точно то, что услышали.", de: "Höre den Satz an, dann tippe genau das, was du hörst." },
  tapToHearSentence: { en: "Tap to hear the sentence", ar: "اضغط للاستماع إلى الجملة", pt: "Toque para ouvir a frase", es: "Toca para escuchar la frase", tr: "Cümleyi dinlemek için dokun", ru: "Нажмите, чтобы услышать предложение", de: "Tippe, um den Satz zu hören" },
  replayAsNeeded: { en: "You can replay as many times as you need", ar: "يمكنك إعادة التشغيل كلما أردت", pt: "Você pode repetir quantas vezes precisar", es: "Puedes repetir todas las veces que necesites", tr: "İhtiyacın kadar tekrar oynatabilirsin", ru: "Вы можете повторять столько раз, сколько нужно", de: "Du kannst so oft wiederholen, wie du möchtest" },
  nextSentence: { en: "Next sentence", ar: "الجملة التالية", pt: "Próxima frase", es: "Siguiente frase", tr: "Sonraki cümle", ru: "Следующее предложение", de: "Nächster Satz" },
  englishTranslation: { en: "English Translation", ar: "الترجمة الإنجليزية", pt: "Tradução em Inglês", es: "Traducción al inglés", tr: "İngilizce çeviri", ru: "Перевод на английский", de: "Englische Übersetzung" },
  arabicTranslation: { en: "Arabic Translation", ar: "الترجمة العربية", pt: "Tradução em Árabe", es: "Traducción al árabe", tr: "Arapça çeviri", ru: "Перевод на арабский", de: "Arabische Übersetzung" },
  tryAgainBtn: { en: "Try Again", ar: "حاول مجدداً", pt: "Tentar Novamente", es: "Intentar de nuevo", tr: "Tekrar dene", ru: "Попробовать снова", de: "Erneut versuchen" },
  articlesAndGrammarWords: { en: "Articles & grammar words", ar: "أدوات التعريف وقواعد الكلمات", pt: "Artigos e palavras gramaticais", es: "Artículos y palabras gramaticales", tr: "Artikeller ve dil bilgisi kelimeleri", ru: "Артикли и слова грамматики", de: "Artikel und Grammatikwörter" },
  typeFrenchArticle: { en: "Type the French article or phrase", ar: "اكتب أداة التعريف الفرنسية أو العبارة", pt: "Digite o artigo ou frase francesa", es: "Escribe el artículo o frase francesa", tr: "Fransızca artikeli veya ifadeyi yaz", ru: "Напишите французский артикль или фразу", de: "Tippe den französischen Artikel oder Ausdruck" },
  englishToFrenchArticle: { en: "English → French article", ar: "العربية ← أداة التعريف الفرنسية", pt: "Inglês → artigo francês", es: "Inglés → artículo francés", tr: "İngilizce → Fransızca artikel", ru: "Английский → французский артикль", de: "Englisch → französischer Artikel" },
  completeExample: { en: "Complete example:", ar: "مثال مكتمل:", pt: "Exemplo completo:", es: "Ejemplo completo:", tr: "Tam örnek:", ru: "Полный пример:", de: "Vollständiges Beispiel:" },
  chooseCorrectForm: { en: "Choose the correct form", ar: "اختر الصيغة الصحيحة", pt: "Escolha a forma correta", es: "Elige la forma correcta", tr: "Doğru formu seç", ru: "Выберите правильную форму", de: "Richtige Form wählen" },
  completeSentence: { en: "Complete the sentence", ar: "أكمل الجملة", pt: "Complete a frase", es: "Completa la frase", tr: "Cümleyi tamamla", ru: "Допишите предложение", de: "Satz vervollständigen" },
  orderWords: { en: "Order the words", ar: "رتب الكلمات", pt: "Ordene as palavras", es: "Ordena las palabras", tr: "Kelimeleri sırala", ru: "Расставьте слова", de: "Wörter ordnen" },
  transformSentence: { en: "Transform the sentence", ar: "حوّل الجملة", pt: "Transforme a frase", es: "Transforma la frase", tr: "Cümleyi dönüştür", ru: "Преобразуйте предложение", de: "Satz umformen" },
  grammarLabel: { en: "📖 Grammar", ar: "📖 قواعد", pt: "📖 Gramática", es: "📖 Gramática", tr: "📖 Dil bilgisi", ru: "📖 Грамматика", de: "📖 Grammatik" },
  referenceTables: { en: "Reference tables", ar: "جداول مرجعية", pt: "Tabelas de referência", es: "Tablas de referencia", tr: "Referans tabloları", ru: "Справочные таблицы", de: "Nachschlagetabellen" },
  writingPractice: { en: "Writing practice", ar: "تمرين الكتابة", pt: "Prática de escrita", es: "Práctica de escritura", tr: "Yazma pratiği", ru: "Практика письма", de: "Schreibübung" },
  practiceWritingFrench: { en: "Practice writing French words and phrases", ar: "تدرّب على كتابة الكلمات والعبارات الفرنسية", pt: "Pratique a escrita de palavras e frases francesas", es: "Practica la escritura de palabras y frases francesas", tr: "Fransızca kelimeleri ve ifadeleri yazarak pratik yap", ru: "Практикуйте написание французских слов и фраз", de: "Übe das Schreiben französischer Wörter und Ausdrücke" },
  writeTheFrenchFor: { en: "Write the French for:", ar: "اكتب الفرنسية لـ:", pt: "Escreva em francês para:", es: "Escribe en francés para:", tr: "Şunun Fransızcasını yaz:", ru: "Напишите на французском:", de: "Schreibe auf Französisch:" },
  trickySpellings: { en: "Tricky spellings", ar: "إملاء صعبة", pt: "Ortografias difíceis", es: "Ortografías difíciles", tr: "Zor yazım kuralları", ru: "Сложные написания", de: "Schwierige Rechtschreibungen" },
  listenThenType: { en: "Listen, then type the correct French spelling", ar: "استمع، ثم اكتب الإملاء الفرنسي الصحيح", pt: "Ouça, depois digite a ortografia francesa correta", es: "Escucha, luego escribe la ortografía francesa correcta", tr: "Dinle, sonra doğru Fransızca yazımı yaz", ru: "Прослушайте, затем напишите правильное французское написание", de: "Höre zu, dann tippe die richtige französische Schreibweise" },
  typeFrenchWordFor: { en: "Type the French word for:", ar: "اكتب الكلمة الفرنسية لـ:", pt: "Digite a palavra francesa para:", es: "Escribe la palabra francesa para:", tr: "Şunun Fransızca kelimesini yaz:", ru: "Напишите французское слово для:", de: "Tippe das französische Wort für:" },
  howItWorks: { en: "How it works", ar: "كيف يعمل", pt: "Como funciona", es: "Cómo funciona", tr: "Nasıl çalışır", ru: "Как это работает", de: "So funktioniert es" },
  rulesToRemember: { en: "Rules to remember", ar: "قواعد للتذكر", pt: "Regras para lembrar", es: "Reglas para recordar", tr: "Hatırlanacak kurallar", ru: "Правила для запоминания", de: "Regeln zum Merken" },
  silentLettersHighlighted: { en: "Silent letters highlighted", ar: "الحروف الصامتة مميزة", pt: "Letras silenciosas destacadas", es: "Letras silenciosas destacadas", tr: "Sessiz harfler vurgulandı", ru: "Немые буквы выделены", de: "Stumme Buchstaben hervorgehoben" },
  notPronounced: { en: "not pronounced", ar: "غير منطوقة", pt: "não pronunciado", es: "no pronunciado", tr: "telaffuz edilmez", ru: "не произносится", de: "nicht ausgesprochen" },
  specialSound: { en: "special sound", ar: "صوت خاص", pt: "som especial", es: "sonido especial", tr: "özel ses", ru: "особый звук", de: "Besonderer Laut" },
  tapToHearWord: { en: "tap to hear", ar: "اضغط للاستماع", pt: "toque para ouvir", es: "toca para escuchar", tr: "dinlemek için dokun", ru: "нажмите, чтобы услышать", de: "Tippen zum Anhören" },
  letterCombinations: { en: "Letter combinations", ar: "مجموعات الحروف", pt: "Combinações de letras", es: "Combinaciones de letras", tr: "Harf kombinasyonları", ru: "Буквенные сочетания", de: "Buchstabenkombinationen" },
  chooseCorrectAnswer: { en: "Choose the correct answer", ar: "اختر الإجابة الصحيحة", pt: "Escolha a resposta correta", es: "Elige la respuesta correcta", tr: "Doğru cevabı seç", ru: "Выберите правильный ответ", de: "Richtige Antwort wählen" },
  fillInTheBlank: { en: "Fill in the blank", ar: "أكمل الفراغ", pt: "Preencha o espaço", es: "Rellena el espacio", tr: "Boşluğu doldur", ru: "Заполните пропуск", de: "Lücke ausfüllen" },
  writePhoneticForm: { en: "Write the phonetic form", ar: "اكتب الصيغة الصوتية", pt: "Escreva a forma fonética", es: "Escribe la forma fonética", tr: "Fonetik formu yaz", ru: "Напишите фонетическую форму", de: "Schreibe die phonetische Form" },
  translationDrills: { en: "Translation drills", ar: "تمارين الترجمة", pt: "Exercícios de tradução", es: "Ejercicios de traducción", tr: "Çeviri alıştırmaları", ru: "Упражнения на перевод", de: "Übersetzungsübungen" },
  seeEnglishTypeFrench: { en: "See English → type the French form", ar: "شاهد العربية ← اكتب الصيغة الفرنسية", pt: "Veja em inglês → digite a forma francesa", es: "Mira en inglés → escribe la forma francesa", tr: "İngilizceyi gör → Fransızca formu yaz", ru: "Посмотрите на английский → напишите французскую форму", de: "Siehe Englisch → tippe die französische Form" },
  typeFrenchTranslation: { en: "Type the French translation", ar: "اكتب الترجمة الفرنسية", pt: "Digite a tradução francesa", es: "Escribe la traducción francesa", tr: "Fransızca çeviriyi yaz", ru: "Напишите французский перевод", de: "Tippe die französische Übersetzung" },
  chooseCorrectConjugation: { en: "Choose the correct conjugation", ar: "اختر التصريف الصحيح", pt: "Escolha a conjugação correta", es: "Elige la conjugación correcta", tr: "Doğru çekimi seç", ru: "Выберите правильное спряжение", de: "Richtige Konjugation wählen" },
  writeConjugatedForm: { en: "Write the conjugated form", ar: "اكتب الصيغة المشروفة", pt: "Escreva a forma conjugada", es: "Escribe la forma conjugada", tr: "Çekilmiş formu yaz", ru: "Напишите спряжённую форму", de: "Schreibe die konjugierte Form" },
  conjugationTables: { en: "Conjugation tables", ar: "جداول التصريف", pt: "Tabelas de conjugação", es: "Tablas de conjugación", tr: "Çekim tabloları", ru: "Таблицы спряжения", de: "Konjugationstabellen" },
  exampleSentences: { en: "Example sentences", ar: "جمل أمثلة", pt: "Frases de exemplo", es: "Frases de ejemplo", tr: "Örnek cümleler", ru: "Примеры предложений", de: "Beispielsätze" },
  verbGroup: { en: "verb", ar: "فعل", pt: "verbo", es: "verbo", tr: "fiil", ru: "глагол", de: "Verb" },
  typeVerb: { en: "Type the verb…", ar: "اكتب الفعل…", pt: "Digite o verbo…", es: "Escribe el verbo…", tr: "Fiili yaz…", ru: "Напишите глагол…", de: "Tippe das Verb…" },

  // Review (SRS)
  review: { en: "Review", ar: "مراجعة", pt: "Revisão", es: "Revisión", tr: "Tekrar", ru: "Повторение", de: "Wiederholung" },
  reviewTab: { en: "Review", ar: "مراجعة", pt: "Revisão", es: "Revisión", tr: "Tekrar", ru: "Повторение", de: "Wiederholung" },
  allCaughtUp: { en: "All caught up!", ar: "لقد تابعت كل شيء!", pt: "Tudo em dia!", es: "¡Todo al día!", tr: "Her şey güncel!", ru: "Всё в актуальном состоянии!", de: "Alles auf dem neuesten Stand!" },
  nothingToReview: { en: "No items due for review right now. Keep learning to add more!", ar: "لا توجد عناصر للمراجعة الآن. واصل التعلم لإضافة المزيد!", pt: "Nenhum item para revisar agora. Continue aprendendo para adicionar mais!", es: "No hay elementos para revisar ahora. ¡Sigue aprendiendo para agregar más!", tr: "Şu an tekrar edilecek öğe yok. Daha fazlası için öğrenmeye devam et!", ru: "Сейчас нет элементов для повторения. Продолжайте учиться, чтобы добавить больше!", de: "Keine Einträge zur Wiederholung. Lerne weiter, um mehr hinzuzufügen!" },
  reviewAgain: { en: "Review Again", ar: "مراجعة مرة أخرى", pt: "Revisar Novamente", es: "Revisar de nuevo", tr: "Tekrar tekrarla", ru: "Повторить снова", de: "Erneut wiederholen" },
  writeFrenchWordFor: { en: "Write the French for:", ar: "اكتب الفرنسية لـ:", pt: "Escreva em francês para:", es: "Escribe en francés para:", tr: "Şunun Fransızcasını yaz:", ru: "Напишите на французском:", de: "Schreibe auf Französisch:" },
  writeFrenchSentenceFor: { en: "Write the French sentence for:", ar: "اكتب الجملة الفرنسية لـ:", pt: "Escreva a frase em francês para:", es: "Escribe la frase en francés para:", tr: "Şunun Fransızca cümlesini yaz:", ru: "Напишите французское предложение для:", de: "Schreibe den französischen Satz für:" },
  loading: { en: "Loading…", ar: "جارٍ التحميل…", pt: "Carregando…", es: "Cargando…", tr: "Yükleniyor…", ru: "Загрузка…", de: "Laden…" },

  // Audio / TTS settings
  audioSettings: { en: "Audio Settings", ar: "إعدادات الصوت", pt: "Configurações de Áudio", es: "Configuración de audio", tr: "Ses ayarları", ru: "Настройки звука", de: "Audioeinstellungen" },
  voiceQuality: { en: "Voice Quality", ar: "جودة الصوت", pt: "Qualidade da Voz", es: "Calidad de voz", tr: "Ses kalitesi", ru: "Качество голоса", de: "Stimmqualität" },
  elevenLabsKey: { en: "ElevenLabs API Key", ar: "مفتاح ElevenLabs API", pt: "Chave API do ElevenLabs", es: "Clave API de ElevenLabs", tr: "ElevenLabs API anahtarı", ru: "API-ключ ElevenLabs", de: "ElevenLabs API-Schlüssel" },
  elevenLabsKeyHint: { en: "Natural-sounding voices powered by ElevenLabs (server-side).", ar: "أصوات طبيعية ب-power من ElevenLabs (خادم).", pt: "Vozes naturais via ElevenLabs (servidor).", es: "Voces naturales vía ElevenLabs (servidor).", tr: "Doğal sesler ElevenLabs ile (sunucu tarafında).", ru: "Естественные голоса через ElevenLabs (серверная сторона).", de: "Natürlich klingende Stimmen über ElevenLabs (serverseitig)." },
  voiceCloud: { en: "Cloud (natural)", ar: "سحابي (طبيعي)", pt: "Nuvem (natural)", es: "Nube (natural)", tr: "Bulut (doğal)", ru: "Облачный (естественный)", de: "Cloud (natürlich)" },
  voiceLocal: { en: "Local (browser)", ar: "محلي (المتصفح)", pt: "Local (navegador)", es: "Local (navegador)", tr: "Yerel (tarayıcı)", ru: "Локальный (браузер)", de: "Lokal (Browser)" },
  apiKeySaved: { en: "API key saved", ar: "تم حفظ مفتاح API", pt: "Chave API salva", es: "Clave API guardada", tr: "API anahtarı kaydedildi", ru: "API-ключ сохранён", de: "API-Schlüssel gespeichert" },
  clearApiKey: { en: "Clear API key", ar: "مسح مفتاح API", pt: "Limpar chave API", es: "Borrar clave API", tr: "API anahtarını temizle", ru: "Очистить API-ключ", de: "API-Schlüssel löschen" },
} as const;

export type TKey = keyof typeof T;

export function t(key: TKey, lang: UILang): string {
  return T[key][lang] ?? T[key]["en"];
}

/** Return the language-appropriate label for the target word/sentence header */
export function getTargetWordLabel(targetLang: string, lang: UILang): string {
  if (lang === "ar") {
    if (targetLang === "german") return "كلمة ألمانية";
    if (targetLang === "arabic") return "كلمة عربية";
    if (targetLang === "spanish") return "كلمة إسبانية";
    if (targetLang === "english") return "كلمة إنجليزية";
    return "كلمة فرنسية";
  }
  if (targetLang === "german") return "German word";
  if (targetLang === "arabic") return "Arabic word";
  if (targetLang === "spanish") return "Spanish word";
  if (targetLang === "english") return "English word";
  return "French word";
}

export function getTargetSentenceLabel(targetLang: string, lang: UILang): string {
  if (lang === "ar") {
    if (targetLang === "german") return "جملة ألمانية";
    if (targetLang === "arabic") return "جملة عربية";
    if (targetLang === "spanish") return "جملة إسبانية";
    if (targetLang === "english") return "جملة إنجليزية";
    return "جملة فرنسية";
  }
  if (targetLang === "german") return "German sentence";
  if (targetLang === "arabic") return "Arabic sentence";
  if (targetLang === "spanish") return "Spanish sentence";
  if (targetLang === "english") return "English sentence";
  return "French sentence";
}

export function getCopyWordLabel(targetLang: string, lang: UILang): string {
  if (lang === "ar") {
    if (targetLang === "german") return "انسخ الكلمة الألمانية كما تظهر أعلاه بالضبط";
    if (targetLang === "spanish") return "انسخ الكلمة الإسبانية كما تظهر أعلاه بالضبط";
    if (targetLang === "english") return "انسخ الكلمة الإنجليزية كما تظهر أعلاه بالضبط";
    return "انسخ الكلمة الفرنسية كما تظهر أعلاه بالضبط";
  }
  if (targetLang === "german") return "Copy the German word exactly as shown above";
  if (targetLang === "spanish") return "Copy the Spanish word exactly as shown above";
  if (targetLang === "english") return "Copy the English word exactly as shown above";
  return "Copy the French word exactly as shown above";
}

export function getCopySentenceLabel(targetLang: string, lang: UILang): string {
  if (lang === "ar") {
    if (targetLang === "german") return "انسخ الجملة الألمانية كما تظهر أعلاه بالضبط";
    if (targetLang === "spanish") return "انسخ الجملة الإسبانية كما تظهر أعلاه بالضبط";
    if (targetLang === "english") return "انسخ الجملة الإنجليزية كما تظهر أعلاه بالضبط";
    return "انسخ الجملة الفرنسية كما تظهر أعلاه بالضبط";
  }
  if (targetLang === "german") return "Copy the German sentence exactly as shown above";
  if (targetLang === "spanish") return "Copy the Spanish sentence exactly as shown above";
  if (targetLang === "english") return "Copy the English sentence exactly as shown above";
  return "Copy the French sentence exactly as shown above";
}

export function getCopyTextLabel(targetLang: string, lang: UILang): string {
  if (lang === "ar") {
    if (targetLang === "german") return "انسخ النص الألماني الكامل كما يظهر أعلاه بالضبط";
    if (targetLang === "spanish") return "انسخ النص الإسباني الكامل كما يظهر أعلاه بالضبط";
    if (targetLang === "english") return "انسخ النص الإنجليزي الكامل كما يظهر أعلاه بالضبط";
    return "انسخ النص الفرنسي الكامل كما يظهر أعلاه بالضبط";
  }
  if (targetLang === "german") return "Copy the full German text exactly as shown above";
  if (targetLang === "spanish") return "Copy the full Spanish text exactly as shown above";
  if (targetLang === "english") return "Copy the full English text exactly as shown above";
  return "Copy the full French text exactly as shown above";
}

export function getTypeWordPlaceholder(targetLang: string, lang: UILang): string {
  if (lang === "ar") {
    if (targetLang === "german") return "اكتب الكلمة الألمانية…";
    if (targetLang === "spanish") return "اكتب الكلمة الإسبانية…";
    if (targetLang === "english") return "اكتب الكلمة الإنجليزية…";
    return "اكتب الكلمة الفرنسية…";
  }
  if (targetLang === "german") return "Type the German word…";
  if (targetLang === "spanish") return "Type the Spanish word…";
  if (targetLang === "english") return "Type the English word…";
  return "Type the French word…";
}

export function getTypeSentencePlaceholder(targetLang: string, lang: UILang): string {
  if (lang === "ar") {
    if (targetLang === "german") return "اكتب الجملة الألمانية…";
    if (targetLang === "spanish") return "اكتب الجملة الإسبانية…";
    if (targetLang === "english") return "اكتب الجملة الإنجليزية…";
    return "اكتب الجملة الفرنسية…";
  }
  if (targetLang === "german") return "Type the German sentence…";
  if (targetLang === "spanish") return "Type the Spanish sentence…";
  if (targetLang === "english") return "Type the English sentence…";
  return "Type the French sentence…";
}

export function getReplyPlaceholder(targetLang: string, lang: UILang): string {
  if (lang === "ar") {
    if (targetLang === "german") return "اكتب ردك بالألمانية…";
    if (targetLang === "spanish") return "اكتب ردك بالإسبانية…";
    if (targetLang === "english") return "اكتب ردك بالإنجليزية…";
    return "اكتب ردك بالفرنسية…";
  }
  if (targetLang === "german") return "Type your reply in German…";
  return "Type your reply in French…";
}

// Section names array — ordered by section number 1-10
export function getSectionNames(lang: UILang): string[] {
  return [
    t("sectionWords", lang),
    t("sectionSentences", lang),
    t("sectionSyllables", lang),
    t("sectionReading", lang),
    t("sectionWritten", lang),
    t("sectionPhonics", lang),
    "",
    "",
    "",
    "",
  ];
}

export function getSectionDescriptions(lang: UILang): string[] {
  return [
    t("descWords", lang),
    t("descSentences", lang),
    t("descSyllables", lang),
    t("descReading", lang),
    t("descWritten", lang),
    t("descPhonics", lang),
    "",
    "",
    "",
    "",
  ];
}

export function getLevelLabel(level: string, lang: UILang): string {
  const map: Record<string, TKey> = {
    A1: "beginner", A2: "elementary", B1: "intermediate", B2: "upperIntermediate",
  };
  return t(map[level] ?? "beginner", lang);
}

export function getXPTitle(xp: number, lang: UILang): string {
  if (xp < 100)  return t("novice", lang);
  if (xp < 300)  return t("apprentice", lang);
  if (xp < 600)  return t("scholar", lang);
  if (xp < 1000) return t("expert", lang);
  return t("master", lang);
}
