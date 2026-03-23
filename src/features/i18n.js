const LOCALE_STORAGE_KEY = "invite-locale";
const LOCALE_CHANGE_EVENT = "invite:localechange";
const DEFAULT_LOCALE = "ru";
const SUPPORTED_LOCALES = new Set(["ru", "tt"]);

const translations = {
  ru: {
    "meta.title": "Свадебное приглашение",
    "locale.switchToRu": "Переключить на русский",
    "locale.switchToTt": "Татарчага күчү",
    "hero.stageLabel": "Пролог",
    "hero.openInvite": "Открыть приглашение",
    "hero.open": "Открыть",
    "hero.invitation": "Приглашение",
    "hero.guestName": "Имя гостя",
    "hero.date": "11.07.2026",
    "hero.intro.first": "Во Вселенной миллиарды звёзд…",
    "hero.intro.second": "Но самые важные — те, что рядом с нами.",
    "page.invite": "Приглашение",
    "story.introTitle": "У каждой звезды есть свой мир<br />Но судьба соединяет вселенные",
    "story.origins.1": "Мы выросли в разных краях.",
    "story.origins.2": "Среди разных пейзажей.",
    "story.origins.3": "Под разными небесами.",
    "story.origins.4": "Каждая планета — это часть нашего пути.",
    "story.origins.5": "Наши семьи. Наши города. Наши воспоминания.",
    "story.origins.6": "Эти миры вращались своими орбитами,",
    "story.origins.7": "пока однажды их траектории не пересеклись.",
    "story.origins.8": "Так родилась новая планета.",
    "story.origins.9": "Наша.",
    "story.guests.1": "Звёзды в этой Вселенной — это вы.",
    "story.guests.2": "Люди, которые были рядом.",
    "story.guests.3": "Люди, которые стали частью нашей истории.",
    "story.guests.4": "Когда вы подтверждаете своё присутствие,",
    "story.guests.5": "ваша звезда загорается",
    "story.guests.6": "и находит своё место на нашей планете.",
    "story.closing.1": "Мы будем счастливы разделить этот день",
    "story.closing.2": "с каждой звездой нашей Вселенной.",
    "date.title": "Вселенная выбрала этот день",
    "date.kicker": "Июль 2026",
    "date.calendarAlt": "Календарь события: июль 2026",
    "location.title": "Место, где сойдутся наши орбиты",
    "location.galleryLabel": "Фотографии локации",
    "location.photo1Alt": "Локация свадьбы: Парк-отель Архангельская Слобода",
    "location.photo2Alt": "Локация свадьбы: вид на Архангельскую Слободу",
    "location.photo3Alt": "Локация свадьбы: детали территории Архангельской Слободы",
    "location.photo4Alt": "Локация свадьбы: ещё один ракурс Архангельской Слободы",
    "location.photo5Alt": "Локация свадьбы: территория и природа комплекса",
    "location.address": "Ульяновская область, Чердаклинский район, село Архангельское, «Парк-отель Архангельская Слобода».",
    "location.routeButton": "Как добраться",
    "timing.title": "Звёздный тайминг дня",
    "timing.listLabel": "Расписание свадебного дня",
    "timing.item1": "Встреча гостей / welcome",
    "timing.item2": "Церемония регистрации",
    "timing.item3": "Начало банкета",
    "timing.item4": "Завершение вечера",
    "dress.title": "Дресс-код",
    "dress.note": "Нам будет особенно приятно, если ваш образ мягко поддержит палитру этого вечера. Но важнее всего, чтобы вы чувствовали себя красиво, свободно и комфортно рядом с нами.",
    "dress.alt": "Палитра дресс-кода: глубокий синий, золотой, серебристо-серый, шампань и айвори",
    "rsvp.title": "Подтверждение присутствия",
    "rsvp.guestLabel": "Ваше имя и фамилия",
    "rsvp.guestPlaceholder": "Имя и фамилия",
    "rsvp.attendance.legend": "Сможете ли вы присутствовать на нашем празднике?",
    "rsvp.attendance.yes": "С радостью буду",
    "rsvp.attendance.no": "К сожалению, не смогу",
    "rsvp.companionLabel": "Если вы будете не одни, заполните поле ниже, пожалуйста.",
    "rsvp.companionPlaceholder": "Имя и фамилия вашего спутника/спутницы",
    "rsvp.drinks.legend": "Ваши предпочтения по напиткам",
    "rsvp.drinks.redWine": "Красное вино",
    "rsvp.drinks.whiteWine": "Белое вино",
    "rsvp.drinks.sparkling": "Игристое / шампанское",
    "rsvp.drinks.whisky": "Виски",
    "rsvp.drinks.cognac": "Коньяк",
    "rsvp.drinks.vodka": "Водка",
    "rsvp.drinks.gin": "Джин",
    "rsvp.drinks.rum": "Ром",
    "rsvp.drinks.tequila": "Текила",
    "rsvp.drinks.samogon": "Самогон",
    "rsvp.drinks.cocktails": "Коктейли",
    "rsvp.drinks.nonAlcoholic": "Без алкоголя",
    "rsvp.earlyArrival.legend": "Планируете ли вы приехать за день до мероприятия?",
    "rsvp.earlyArrival.yes": "Да",
    "rsvp.earlyArrival.no": "Нет",
    "rsvp.earlyArrival.local": "Я местный!",
    "rsvp.noteLabel": "Пожелания или важная информация для нас",
    "rsvp.notePlaceholder": "Напишите, если хотите чем-то поделиться",
    "rsvp.submit": "Отправить ответ",
    "rsvp.error.guestName": "Пожалуйста, укажите имя и фамилию.",
    "rsvp.error.attendance": "Пожалуйста, выберите вариант ответа.",
    "rsvp.error.companionName": "Укажите имя и фамилию спутника/спутницы или оставьте поле пустым.",
    "rsvp.error.earlyArrival": "Пожалуйста, выберите вариант ответа.",
    "rsvp.error.form": "Пожалуйста, заполните обязательные поля.",
    "rsvp.status.successLocal": "Ответ принят. Финальная сцена уже открыта для вас.",
    "rsvp.status.pending": "Сохраняем ваш ответ...",
    "rsvp.status.success": "Ответ сохранён. Финальная сцена уже открыта для вас.",
    "rsvp.status.error": "Не удалось отправить ответ. Финальная сцена ниже уже обновлена локально, но ответ стоит повторить позже.",
    "finale.namedStarsLabel": "Именные звёзды гостей",
    "finale.planetAlt": "Центральная планета финальной сцены",
    "finale.heading.singular": "Новая звезда уже на нашем небе",
    "finale.heading.plural": "Новые звезды на нашем небе",
    "finale.body.declined.duo": "{guestName} и {companionName}, спасибо, что откликнулись. Даже если в этот день вы не рядом, ваши имена всё равно остаются частью нашего неба.",
    "finale.body.declined.solo": "Спасибо, что откликнулись. Даже если в этот день вы не рядом, ваше имя всё равно остаётся частью нашего неба.",
    "finale.body.attending.duo": "{guestName} и {companionName}, спасибо, что откликнулись и будете рядом с нами в этот день. Наше небо уже светится теплее благодаря вам двоим.",
    "finale.body.attending.solo": "Спасибо, что откликнулись и будете рядом с нами в этот день. Наше небо уже светится теплее благодаря вам.",
    "finale.defaultGuest": "Дорогой гость",
    "countdown.daysUnit": "д",
    "audio.toggle.enable": "Включить музыку",
    "audio.toggle.disable": "Выключить музыку",
    "audio.status.idle": "Музыка готова.",
    "audio.status.blocked": "Автозапуск заблокирован. Включите музыку одним тапом.",
    "audio.status.playing": "Музыка уже звучит.",
    "audio.status.muted": "Музыка выключена.",
    "audio.status.unavailable": "Музыкальный файл пока не подключён."
  },
  tt: {
    "meta.title": "Туйга чакыру",
    "locale.switchToRu": "Русчага күчү",
    "locale.switchToTt": "Татарчага күчү",
    "hero.stageLabel": "Кереш",
    "hero.openInvite": "Чакыруны ачу",
    "hero.open": "Ачу",
    "hero.invitation": "Чакыруны",
    "hero.guestName": "Кунак исеме",
    "hero.date": "11.07.2026",
    "hero.intro.first": "Галәмдә миллиардлаган йолдызлар бар…",
    "hero.intro.second": "Ә иң кадерлеләре — безнең янәшәдәгеләре.",
    "page.invite": "Чакыру",
    "story.introTitle": "Һәр йолдызның үз дөньясы бар<br />Ләкин язмыш галәмнәрне тоташтыра",
    "story.origins.1": "Без төрле якларда үстек.",
    "story.origins.2": "Төрле манзаралар арасында.",
    "story.origins.3": "Төрле күкләр астында.",
    "story.origins.4": "Һәр планета — безнең юлның бер өлеше.",
    "story.origins.5": "Безнең гаиләләр. Безнең шәһәрләр. Безнең хатирәләр.",
    "story.origins.6": "Бу дөньялар үз орбиталарында әйләнде,",
    "story.origins.7": "бер мәлдә аларның юллары кисешкәнче.",
    "story.origins.8": "Шул чакта яңа планета туды.",
    "story.origins.9": "Безнеке.",
    "story.guests.1": "Бу Галәмдәге йолдызлар — сез.",
    "story.guests.2": "Янәшәбездә булган кешеләр.",
    "story.guests.3": "Безнең тарихның бер өлеше булган кешеләр.",
    "story.guests.4": "Сез килүегезне раслагач,",
    "story.guests.5": "сезнең йолдыз кабына",
    "story.guests.6": "һәм безнең планетада үз урынын таба.",
    "story.closing.1": "Без бу көнне",
    "story.closing.2": "Галәмебезнең һәр йолдызы белән бүлешергә бик шат булырбыз.",
    "date.title": "Галәм бу көнне сайлады",
    "date.kicker": "2026 елның июле",
    "date.calendarAlt": "Чара календаре: 2026 елның июле",
    "location.title": "Орбиталарыбыз кушылачак урын",
    "location.galleryLabel": "Локация фотолары",
    "location.photo1Alt": "Туй урыны: Архангельская Слобода парк-отеле",
    "location.photo2Alt": "Туй урыны: Архангельская Слобода күренеше",
    "location.photo3Alt": "Туй урыны: Архангельская Слобода территориясенең детальләре",
    "location.photo4Alt": "Туй урыны: Архангельская Слободаның тагын бер ракурсы",
    "location.photo5Alt": "Туй урыны: комплекс территориясе һәм табигате",
    "location.address": "Ульяновск өлкәсе, Чердаклы районы, Архангельское авылы, «Парк-отель Архангельская Слобода».",
    "location.routeButton": "Ничек барып җитәргә",
    "timing.title": "Көннең йолдызлы таймингы",
    "timing.listLabel": "Туй көне расписаниесе",
    "timing.item1": "Кунакларны каршы алу / welcome",
    "timing.item2": "Теркәлү тантанасы",
    "timing.item3": "Бәйрәм мәҗлесе башлана",
    "timing.item4": "Кичәнең тәмамлануы",
    "dress.title": "Дресс-код",
    "dress.note": "Әгәр образларыгыз бу кичәнең палитрасын йомшак кына хупласа, безгә бигрәк тә рәхәт булыр. Әмма иң мөһиме — сез безнең янәшәдә үзегезне матур, иркен һәм уңайлы хис итегез.",
    "dress.alt": "Дресс-код палитрасы: тирән зәңгәр, алтын, көмешсу соры, шампань һәм айвори",
    "rsvp.title": "Катнашуны раслау",
    "rsvp.guestLabel": "Исемегез һәм фамилиягез",
    "rsvp.guestPlaceholder": "Исем һәм фамилия",
    "rsvp.attendance.legend": "Безнең бәйрәмдә катнаша алырсызмы?",
    "rsvp.attendance.yes": "Шатланып киләм",
    "rsvp.attendance.no": "Кызганыч, килә алмыйм",
    "rsvp.companionLabel": "Әгәр сез парыгыз белән киләсез икән, зинһар, түбәндәге кырны тутырыгыз.",
    "rsvp.companionPlaceholder": "Юлдашыгызның исеме һәм фамилиясе",
    "rsvp.drinks.legend": "Эчемлекләр буенча өстенлекләрегез",
    "rsvp.drinks.redWine": "Кызыл шәраб",
    "rsvp.drinks.whiteWine": "Ак шәраб",
    "rsvp.drinks.sparkling": "Күбекле шәраб / шампанское",
    "rsvp.drinks.whisky": "Виски",
    "rsvp.drinks.cognac": "Коньяк",
    "rsvp.drinks.vodka": "Аракы",
    "rsvp.drinks.gin": "Джин",
    "rsvp.drinks.rum": "Ром",
    "rsvp.drinks.tequila": "Текила",
    "rsvp.drinks.samogon": "Самогон",
    "rsvp.drinks.cocktails": "Коктейльләр",
    "rsvp.drinks.nonAlcoholic": "Алкогольсез",
    "rsvp.earlyArrival.legend": "Чарага бер көн алдан килергә уйлыйсызмы?",
    "rsvp.earlyArrival.yes": "Әйе",
    "rsvp.earlyArrival.no": "Юк",
    "rsvp.earlyArrival.local": "Мин моннан!",
    "rsvp.noteLabel": "Безгә теләкләрегез яки мөһим мәгълүмат",
    "rsvp.notePlaceholder": "Әгәр теләсәгез, монда язып калдырыгыз",
    "rsvp.submit": "Җавап җибәрергә",
    "rsvp.error.guestName": "Зинһар, исем һәм фамилиягезне күрсәтегез.",
    "rsvp.error.attendance": "Зинһар, җавап вариантын сайлагыз.",
    "rsvp.error.companionName": "Юлдашыгызның исем-фамилиясен языгыз яки кырны буш калдырыгыз.",
    "rsvp.error.earlyArrival": "Зинһар, җавап вариантын сайлагыз.",
    "rsvp.error.form": "Зинһар, мәҗбүри кырларны тутырыгыз.",
    "rsvp.status.successLocal": "Җавабыгыз кабул ителде. Финал күренеше сезнең өчен инде ачылды.",
    "rsvp.status.pending": "Җавабыгызны саклыйбыз...",
    "rsvp.status.success": "Җавабыгыз сакланды. Финал күренеше сезнең өчен инде ачылды.",
    "rsvp.status.error": "Җавапны җибәреп булмады. Түбәндәге финал күренеше инде локаль рәвештә яңартылды, ләкин соңрак тагын бер кат җибәреп карагыз.",
    "finale.namedStarsLabel": "Кунакларның исемле йолдызлары",
    "finale.planetAlt": "Финал күренешенең үзәк планетасы",
    "finale.heading.singular": "Безнең күктә яңа йолдыз кабынды",
    "finale.heading.plural": "Безнең күктә яңа йолдызлар кабынды",
    "finale.body.declined.duo": "{guestName} белән {companionName}, җавап биргәнегез өчен рәхмәт. Бу көнне янәшә була алмасагыз да, исемнәрегез барыбер безнең күктә калачак.",
    "finale.body.declined.solo": "Җавап биргәнегез өчен рәхмәт. Бу көнне янәшә була алмасагыз да, исемегез барыбер безнең күктә калачак.",
    "finale.body.attending.duo": "{guestName} белән {companionName}, җавап биргәнегез һәм бу көнне безнең янәшә булачагыгыз өчен рәхмәт. Сезнең икегез аркасында безнең күк тагын да яктырак балкый.",
    "finale.body.attending.solo": "Җавап биргәнегез һәм бу көнне безнең янәшә булачагыгыз өчен рәхмәт. Безнең күк сезнең белән тагын да яктырак балкый.",
    "finale.defaultGuest": "Кадерле кунак",
    "countdown.daysUnit": "көн",
    "audio.toggle.enable": "Музыканы кабызырга",
    "audio.toggle.disable": "Музыканы сүндерергә",
    "audio.status.idle": "Музыка әзер.",
    "audio.status.blocked": "Автозапуск блокланды. Музыканы бер тап белән кабызыгыз.",
    "audio.status.playing": "Музыка яңгырый.",
    "audio.status.muted": "Музыка сүндерелде.",
    "audio.status.unavailable": "Музыка файлы әле тоташтырылмаган."
  }
};

const staticSpecs = [
  { selector: "title", key: "meta.title" },
  { selector: "[data-hero-stage]", key: "hero.stageLabel", attr: "aria-label" },
  { selector: ".planet-cta__label", key: "hero.openInvite", attr: "aria-label" },
  { selector: ".planet-cta__label-part:first-child", key: "hero.open" },
  { selector: ".planet-cta__label-part:last-child", key: "hero.invitation" },
  { selector: "[data-guest-name]", key: "hero.guestName" },
  { selector: "[data-hero-date]", key: "hero.date" },
  { selector: ".intro-text__line:first-child", key: "hero.intro.first" },
  { selector: "[data-intro-text-second]", key: "hero.intro.second" },
  { selector: "[data-open-target]", key: "page.invite", attr: "aria-label" },
  { selector: ".story-intro-header .continuation-title", key: "story.introTitle", html: true },
  { selector: ".story-panel--origins p:nth-of-type(1)", key: "story.origins.1" },
  { selector: ".story-panel--origins p:nth-of-type(2)", key: "story.origins.2" },
  { selector: ".story-panel--origins p:nth-of-type(3)", key: "story.origins.3" },
  { selector: ".story-panel--origins p:nth-of-type(4)", key: "story.origins.4" },
  { selector: ".story-panel--origins p:nth-of-type(5)", key: "story.origins.5" },
  { selector: ".story-panel--origins p:nth-of-type(6)", key: "story.origins.6" },
  { selector: ".story-panel--origins p:nth-of-type(7)", key: "story.origins.7" },
  { selector: ".story-panel--origins p:nth-of-type(8)", key: "story.origins.8" },
  { selector: ".story-panel--origins p:nth-of-type(9)", key: "story.origins.9" },
  { selector: ".story-panel--guests p:nth-of-type(1)", key: "story.guests.1" },
  { selector: ".story-panel--guests p:nth-of-type(2)", key: "story.guests.2" },
  { selector: ".story-panel--guests p:nth-of-type(3)", key: "story.guests.3" },
  { selector: ".story-panel--guests p:nth-of-type(4)", key: "story.guests.4" },
  { selector: ".story-panel--guests p:nth-of-type(5)", key: "story.guests.5" },
  { selector: ".story-panel--guests p:nth-of-type(6)", key: "story.guests.6" },
  { selector: ".story-panel--closing p:nth-of-type(1)", key: "story.closing.1" },
  { selector: ".story-panel--closing p:nth-of-type(2)", key: "story.closing.2" },
  { selector: ".date-title", key: "date.title" },
  { selector: ".calendar-kicker", key: "date.kicker" },
  { selector: ".date-calendar-image", key: "date.calendarAlt", attr: "alt" },
  { selector: ".location-title", key: "location.title" },
  { selector: ".location-gallery", key: "location.galleryLabel", attr: "aria-label" },
  { selector: ".location-gallery .location-photo-frame:nth-of-type(1) .location-photo", key: "location.photo1Alt", attr: "alt" },
  { selector: ".location-gallery .location-photo-frame:nth-of-type(2) .location-photo", key: "location.photo2Alt", attr: "alt" },
  { selector: ".location-gallery .location-photo-frame:nth-of-type(3) .location-photo", key: "location.photo3Alt", attr: "alt" },
  { selector: ".location-gallery .location-photo-frame:nth-of-type(4) .location-photo", key: "location.photo4Alt", attr: "alt" },
  { selector: ".location-gallery .location-photo-frame:nth-of-type(5) .location-photo", key: "location.photo5Alt", attr: "alt" },
  { selector: ".location-address", key: "location.address" },
  { selector: "[data-route-button]", key: "location.routeButton" },
  { selector: ".section-header--timing .continuation-title", key: "timing.title" },
  { selector: ".timing-list", key: "timing.listLabel", attr: "aria-label" },
  { selector: ".timing-item:nth-of-type(1) .timing-item__label", key: "timing.item1" },
  { selector: ".timing-item:nth-of-type(2) .timing-item__label", key: "timing.item2" },
  { selector: ".timing-item:nth-of-type(3) .timing-item__label", key: "timing.item3" },
  { selector: ".timing-item:nth-of-type(4) .timing-item__label", key: "timing.item4" },
  { selector: ".section-header--dresscode .continuation-title", key: "dress.title" },
  { selector: ".dresscode-note", key: "dress.note" },
  { selector: ".dresscode-photo", key: "dress.alt", attr: "alt" },
  { selector: ".section-header--rsvp .continuation-title", key: "rsvp.title" },
  { selector: "label[for='guestName']", key: "rsvp.guestLabel" },
  { selector: "#guestName", key: "rsvp.guestPlaceholder", attr: "placeholder" },
  { selector: "form[data-rsvp-form] > fieldset:nth-of-type(1) .rsvp-legend", key: "rsvp.attendance.legend" },
  { selector: "input[name='attendance'][value='yes'] + span", key: "rsvp.attendance.yes" },
  { selector: "input[name='attendance'][value='no'] + span", key: "rsvp.attendance.no" },
  { selector: "label[for='companionName']", key: "rsvp.companionLabel" },
  { selector: "#companionName", key: "rsvp.companionPlaceholder", attr: "placeholder" },
  { selector: "form[data-rsvp-form] > fieldset:nth-of-type(2) .rsvp-legend", key: "rsvp.drinks.legend" },
  { selector: "input[name='drinks'][value='Красное вино'] + span", key: "rsvp.drinks.redWine" },
  { selector: "input[name='drinks'][value='Белое вино'] + span", key: "rsvp.drinks.whiteWine" },
  { selector: "input[name='drinks'][value='Игристое / шампанское'] + span", key: "rsvp.drinks.sparkling" },
  { selector: "input[name='drinks'][value='Виски'] + span", key: "rsvp.drinks.whisky" },
  { selector: "input[name='drinks'][value='Коньяк'] + span", key: "rsvp.drinks.cognac" },
  { selector: "input[name='drinks'][value='Водка'] + span", key: "rsvp.drinks.vodka" },
  { selector: "input[name='drinks'][value='Джин'] + span", key: "rsvp.drinks.gin" },
  { selector: "input[name='drinks'][value='Ром'] + span", key: "rsvp.drinks.rum" },
  { selector: "input[name='drinks'][value='Текила'] + span", key: "rsvp.drinks.tequila" },
  { selector: "input[name='drinks'][value='Самогон'] + span", key: "rsvp.drinks.samogon" },
  { selector: "input[name='drinks'][value='Коктейли'] + span", key: "rsvp.drinks.cocktails" },
  { selector: "input[name='drinks'][value='Без алкоголя'] + span", key: "rsvp.drinks.nonAlcoholic" },
  { selector: "form[data-rsvp-form] > fieldset:nth-of-type(3) .rsvp-legend", key: "rsvp.earlyArrival.legend" },
  { selector: "input[name='earlyArrival'][value='yes'] + span", key: "rsvp.earlyArrival.yes" },
  { selector: "input[name='earlyArrival'][value='no'] + span", key: "rsvp.earlyArrival.no" },
  { selector: "input[name='earlyArrival'][value='unknown'] + span", key: "rsvp.earlyArrival.local" },
  { selector: "label[for='rsvpNote']", key: "rsvp.noteLabel" },
  { selector: "#rsvpNote", key: "rsvp.notePlaceholder", attr: "placeholder" },
  { selector: ".rsvp-submit", key: "rsvp.submit" },
  { selector: "[data-finale-named-stars]", key: "finale.namedStarsLabel", attr: "aria-label" },
  { selector: "[data-finale-planet]", key: "finale.planetAlt", attr: "alt" },
  { selector: "[data-finale-heading]", key: "finale.heading.singular" }
];

function interpolate(template, params = {}) {
  return String(template).replace(/\{(\w+)\}/g, (_, key) => {
    return params[key] == null ? "" : String(params[key]);
  });
}

function getStoredLocale() {
  try {
    return window.localStorage.getItem(LOCALE_STORAGE_KEY) || "";
  } catch (error) {
    return "";
  }
}

function setStoredLocale(locale) {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch (error) {
    // ignore storage failures
  }
}

export function getLocale() {
  const stored = getStoredLocale();
  if (SUPPORTED_LOCALES.has(stored)) {
    return stored;
  }

  const lang = document.documentElement.lang;
  if (SUPPORTED_LOCALES.has(lang)) {
    return lang;
  }

  return DEFAULT_LOCALE;
}

export function t(key, params = {}, locale = getLocale()) {
  const localeTable = translations[SUPPORTED_LOCALES.has(locale) ? locale : DEFAULT_LOCALE] || translations[DEFAULT_LOCALE];
  const fallbackTable = translations[DEFAULT_LOCALE];
  const value = localeTable[key] ?? fallbackTable[key] ?? key;
  return interpolate(value, params);
}

function updateLocaleToggle(toggle, locale) {
  if (!(toggle instanceof HTMLButtonElement)) {
    return;
  }

  const nextLocale = locale === "tt" ? "ru" : "tt";
  toggle.classList.toggle("is-active", locale === "tt");
  toggle.setAttribute("aria-label", t(nextLocale === "tt" ? "locale.switchToTt" : "locale.switchToRu", {}, locale));
  toggle.title = t(nextLocale === "tt" ? "locale.switchToTt" : "locale.switchToRu", {}, locale);
}

export function applyStaticTranslations(locale = getLocale()) {
  document.documentElement.lang = locale;

  staticSpecs.forEach((spec) => {
    const node = document.querySelector(spec.selector);
    if (!(node instanceof HTMLElement) && !(node instanceof HTMLInputElement) && !(node instanceof HTMLTextAreaElement) && !(node instanceof HTMLImageElement) && !(node instanceof HTMLTitleElement)) {
      return;
    }

    const value = t(spec.key, {}, locale);
    if (spec.html) {
      node.innerHTML = value;
      return;
    }

    if (spec.attr) {
      node.setAttribute(spec.attr, value);
      return;
    }

    node.textContent = value;
  });

  updateLocaleToggle(document.querySelector("[data-locale-toggle]"), locale);
}

export function setLocale(locale) {
  const nextLocale = SUPPORTED_LOCALES.has(locale) ? locale : DEFAULT_LOCALE;
  setStoredLocale(nextLocale);
  applyStaticTranslations(nextLocale);
  window.dispatchEvent(new CustomEvent(LOCALE_CHANGE_EVENT, { detail: { locale: nextLocale } }));
  return nextLocale;
}

export function toggleLocale() {
  return setLocale(getLocale() === "tt" ? "ru" : "tt");
}

export function onLocaleChange(listener) {
  if (typeof listener !== "function") {
    return () => {};
  }

  const handler = (event) => {
    listener(event.detail?.locale || getLocale(), event);
  };

  window.addEventListener(LOCALE_CHANGE_EVENT, handler);
  return () => {
    window.removeEventListener(LOCALE_CHANGE_EVENT, handler);
  };
}

export function initSiteLocale() {
  const toggle = document.querySelector("[data-locale-toggle]");
  const initialLocale = getLocale();

  if (toggle instanceof HTMLButtonElement && !toggle.dataset.localeBound) {
    toggle.dataset.localeBound = "true";
    toggle.addEventListener("click", () => {
      toggleLocale();
    });
  }

  applyStaticTranslations(initialLocale);
  window.__inviteI18n = {
    t,
    getLocale
  };

  return {
    locale: initialLocale,
    setLocale,
    toggleLocale
  };
}
