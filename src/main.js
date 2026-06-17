const money = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
});

const { createApp } = Vue;

createApp({
  data() {
    const cities = [
      {
        name: 'Казань',
        days: 2,
        basePrice: 7800,
        plans: {
          Природа: ['Озеро Кабан', 'Парк Урицкого', 'Вечерняя набережная'],
          Город: ['Кремль', 'Баумана', 'Смотровая у Чаши'],
          Гастро: ['Татарский завтрак', 'Мастер-класс эчпочмака', 'Кофейни центра'],
        },
      },
      {
        name: 'Сочи',
        days: 3,
        basePrice: 12600,
        plans: {
          Природа: ['Тисо-самшитовая роща', 'Морская прогулка', 'Закат в горах'],
          Город: ['Морпорт', 'Дендрарий', 'Вечерний променад'],
          Гастро: ['Рынок Адлера', 'Черноморская кухня', 'Ужин у моря'],
        },
      },
      {
        name: 'Нижний Новгород',
        days: 2,
        basePrice: 6900,
        plans: {
          Природа: ['Стрелка', 'Канатная дорога', 'Парк Швейцария'],
          Город: ['Кремль', 'Большая Покровская', 'Закат на набережной'],
          Гастро: ['Завтрак в центре', 'Локальные сыроварни', 'Ужин с видом'],
        },
      },
    ];

    return {
      menuOpen: false,
      cities,
      selectedCity: cities[0],
      moods: ['Природа', 'Город', 'Гастро'],
      selectedMood: 'Город',
      travelers: 2,
      activeRouteFilter: 'Все',
      activeReviewIndex: 0,
      openFaq: 0,
      form: {
        name: '',
        email: '',
        message: '',
      },
      formStatus: {
        type: 'hint',
        text: 'Заполни поля и нажми кнопку.',
      },
      routes: [
        {
          title: 'Город без суеты',
          type: 'Город',
          price: 'от 6 900 ₽',
          description: 'Короткая прогулка по главным местам, смотровые точки и уютные кофейни.',
          tags: ['2 дня', 'пешком', 'музеи'],
        },
        {
          title: 'Лес, вода и воздух',
          type: 'Природа',
          price: 'от 7 800 ₽',
          description: 'Маршрут с парками, водой и спокойным темпом без ранних подъемов.',
          tags: ['релакс', 'фото', 'пикник'],
        },
        {
          title: 'Гастро-выходные',
          type: 'Гастро',
          price: 'от 8 400 ₽',
          description: 'Локальная кухня, рынки, мастер-класс и подборка проверенных мест.',
          tags: ['еда', 'рынки', 'вечер'],
        },
        {
          title: 'Маленькое приключение',
          type: 'Природа',
          price: 'от 9 500 ₽',
          description: 'Чуть больше движения: тропа, видовая точка и вечерний отдых.',
          tags: ['активно', 'виды', '3 дня'],
        },
      ],
      reviews: [
        {
          name: 'Марина',
          route: 'Казань, 2 дня',
          text: 'Маршрут получился плотным, но без ощущения гонки. Особенно понравился блок с кафе рядом с точками.',
        },
        {
          name: 'Илья',
          route: 'Сочи, 3 дня',
          text: 'Удобно, что бюджет меняется сразу. Быстро понял, какой формат поездки потяну.',
        },
        {
          name: 'Ника',
          route: 'Нижний Новгород, 2 дня',
          text: 'Хорошая структура: день, точки, примерные траты. Для выходных самое то.',
        },
      ],
      faqs: [
        {
          question: 'Можно ли спланировать поездку за один вечер?',
          answer:
            'Да. Для короткого маршрута достаточно выбрать город, формат отдыха и число путешественников.',
        },
        {
          question: 'Бюджет точный?',
          answer:
            'Это ориентир для старта. Итог зависит от дат, транспорта, жилья и личного темпа поездки.',
        },
        {
          question: 'Что делать, если едем компанией?',
          answer:
            'Укажи число путешественников в планировщике. Бюджет пересчитается для всей группы.',
        },
      ],
    };
  },
  computed: {
    currentPlan() {
      return this.selectedCity.plans[this.selectedMood];
    },
    tripTotal() {
      const moodExtra = {
        Природа: 900,
        Город: 600,
        Гастро: 1400,
      };

      return money.format((this.selectedCity.basePrice + moodExtra[this.selectedMood]) * this.travelers);
    },
    averageBudget() {
      const total = this.cities.reduce((sum, city) => sum + city.basePrice, 0);
      return money.format(total / this.cities.length);
    },
    routeFilters() {
      return ['Все', ...new Set(this.routes.map((route) => route.type))];
    },
    filteredRoutes() {
      if (this.activeRouteFilter === 'Все') {
        return this.routes;
      }

      return this.routes.filter((route) => route.type === this.activeRouteFilter);
    },
    activeReview() {
      return this.reviews[this.activeReviewIndex];
    },
  },
  methods: {
    submitForm() {
      const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.form.email);

      if (!this.form.name || !emailIsValid || this.form.message.length < 10) {
        this.formStatus = {
          type: 'error',
          text: 'Проверь имя, email и сообщение от 10 символов.',
        };
        return;
      }

      this.formStatus = {
        type: 'success',
        text: `Спасибо, ${this.form.name}! Подборка маршрутов почти готова.`,
      };
      this.form = { name: '', email: '', message: '' };
    },
  },
}).mount('#app');
