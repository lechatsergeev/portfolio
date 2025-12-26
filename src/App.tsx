import { useState, useEffect } from 'react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { Button } from './components/ui/button';
import { Send, Phone } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      let currentSection = '';

      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop;
        const sectionHeight = (section as HTMLElement).clientHeight;
        if (window.pageYOffset >= sectionTop - 100) {
          currentSection = section.getAttribute('id') || '';
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-xl">@lechatsergeev</div>
          <nav className="flex gap-8">
            <button
              onClick={() => scrollToSection('cases')}
              className={`transition-colors hover:text-black ${
                activeSection === 'cases' ? 'text-black' : 'text-gray-600'
              }`}
            >
              Кейсы
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className={`transition-colors hover:text-black ${
                activeSection === 'about' ? 'text-black' : 'text-gray-600'
              }`}
            >
              Обо мне
            </button>
            <button
              onClick={() => scrollToSection('contacts')}
              className={`transition-colors hover:text-black ${
                activeSection === 'contacts' ? 'text-black' : 'text-gray-600'
              }`}
            >
              Контакты
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-48 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-7xl mb-6">Привет, я Лёша!</h1>
              <p className="text-3xl text-gray-600 mb-16 leading-tight">
                Графический дизайнер. Создаю материалы, которые решают задачи бизнеса
              </p>

              <div className="flex flex-wrap gap-4 mb-16">
                <Button
                  onClick={() => scrollToSection('cases')}
                  className="rounded-full px-8 py-6 bg-black text-white hover:bg-gray-800 transition-all"
                >
                  Посмотреть кейс
                </Button>
                <Button
                  variant="outline"
                  className="rounded-full px-8 py-6 border-2 border-black hover:bg-gray-50 transition-all"
                >
                  Скачать PDF кейса
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-3 text-lg">
                  <Phone className="w-5 h-5" />
                  <span>+7 (900) 000-00-00</span>
                </div>
                <Button
                  variant="outline"
                  className="rounded-full px-6 py-3 border-2 border-black hover:bg-gray-50 transition-all flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  @your_telegram
                </Button>
              </div>
            </div>
            
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1620216464337-69f08c564cf1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMGRlc2lnbmVyJTIwc21pbGluZ3xlbnwxfHx8fDE3NjY3NTY0OTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Лёша - графический дизайнер"
                className="w-full rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Cases Section */}
      <section id="cases" className="py-48 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-8xl mb-32">Кейсы</h2>

          {/* Case: Coffee Shop */}
          <div className="mb-48">
            <div className="max-w-4xl mb-12">
              <h3 className="text-5xl mb-8 leading-tight">
                Продающий сайт для кофейных зёрен в кофейне «Будем Знакомы»
              </h3>
              <p className="text-2xl text-gray-600 mb-12">
                Кофейня не могла продать зёрна
              </p>

              <p className="text-xl text-gray-700 leading-relaxed mb-12">
                У кофейни «Будем Знакомы» своя обжарка кофе. Они жарят кофе только под
                потребности двух кофеен в Санкт-Петербурге, при этом продают пачки зёрен по
                200 грамм. За два года большая часть таких упаковок не продавалась — их
                открывали и заваривали прямо в кофейне, чтобы зерно не пропало. Я предложил
                создать одностраничный лендинг по продаже зерна, который помог бы решить
                проблему с продажами и повысить доверие к бренду. Проект был принят, и я
                приступил к реализации.
              </p>

              <h4 className="text-2xl mb-4">Роль и сроки</h4>
              <p className="text-lg text-gray-700 leading-relaxed">
                Моя роль: дизайн, верстка и техническая реализация — я проектировал
                визуальную систему, сверстал лендинг в Figma Make, настроил деплой на GitHub
                Pages и организовал приём заказов через сервер на Render и Telegram-бот. Срок
                реализации: 6 недель, с середины ноября по конец декабря.
              </p>
            </div>
          </div>

          {/* First Design Concept Section */}
          <div className="mb-48">
            <div className="max-w-4xl mb-12">
              <h4 className="text-4xl mb-16">
                Первая проработка дизайн-концепции на печатных материалах
              </h4>

              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Прежде чем создавать сайт, было принято решение проработать дизайн на
                печатных носителях: меню, ценниках и других материалах.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-16">
              <div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1709094703294-6300ed816d1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBzaG9wJTIwbWVudSUyMGRlc2lnbnxlbnwxfHx8fDE3NjY3NTU4NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Меню кофейни"
                  className="w-full rounded-2xl"
                />
                <p className="text-sm text-gray-500 mt-3">
                  Печатное меню с первой версией визуальной системы
                </p>
              </div>
              <div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1739476479445-20ff3e718314?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0eXBvZ3JhcGh5JTIwcG9zdGVyJTIwZGVzaWdufGVufDF8fHx8MTc2Njc1MzM0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Типографика"
                  className="w-full rounded-2xl"
                />
                <p className="text-sm text-gray-500 mt-3">
                  Типографическая иерархия и выбор шрифтов
                </p>
              </div>
            </div>

            <div className="max-w-4xl mb-12">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Я сделал оформление удобным и функциональным для гостей кофейни: подобрал
                две гарнитуры — Gibbs Sans как акцидентный шрифт для заголовков и PT Sans
                для основного текста — и настроил типографическую иерархию для быстрого
                считывания информации.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mb-16">
              <div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1685956030838-bde2f02234c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWZlJTIwaW50ZXJpb3IlMjB3YXJtfGVufDF8fHx8MTc2Njc1NTg1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Интерьер кофейни"
                  className="w-full rounded-2xl"
                />
                <p className="text-sm text-gray-500 mt-3">
                  Интерьер кофейни с печатными материалами
                </p>
              </div>
              <div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1563382931489-e77a18817459?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBicmFuZGluZyUyMHBhY2thZ2luZ3xlbnwxfHx8fDE3NjY3NTU4NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Упаковка кофе"
                  className="w-full rounded-2xl"
                />
                <p className="text-sm text-gray-500 mt-3">
                  Брендинг на упаковке кофейных зёрен
                </p>
              </div>
              <div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1672570050756-4f1953bde478?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiZWFucyUyMHJvYXN0aW5nfGVufDF8fHx8MTc2Njc0MzQ5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Кофейные зёрна"
                  className="w-full rounded-2xl"
                />
                <p className="text-sm text-gray-500 mt-3">
                  Фирменные кофейные зёрна собственной обжарки
                </p>
              </div>
            </div>

            <div className="max-w-4xl mb-12">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Выбранные умеренно-яркие оттенки хорошо согласовывались с интерьером
                кофеен и предыдущими материалами, что упростило внедрение печатных макетов
                в повседневную практику точки.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Поскольку я работал один и задача на этом этапе была прагматичной,
                брендинг оформлялся без полного брендбука — этого решения хватило для
                оперативной печати и внедрения.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                Печатные материалы улучшили читаемость и порядок в выдаче информации,
                однако они не создали выраженной цифровой идентичности, необходимой для
                онлайн-продаж. На основании этого я перешёл ко второй итерации — уже с
                фокусом на сайт.
              </p>
            </div>
          </div>

          {/* Second Design Concept Section */}
          <div className="mb-48">
            <div className="max-w-4xl mb-12">
              <h4 className="text-4xl mb-16">Проработка второй дизайн-концепции на сайте</h4>

              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Перепечатывать материалы ради смены визуала было нецелесообразно; макеты
                без опоры на реальный продукт тоже малоэффективны. Поэтому я стал
                формировать дизайн-концепцию прямо в процессе создания сайта, чтобы дизайн
                и функционал рождались вместе.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-16">
              <div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1707836868495-3307d371aba4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwZGVzaWduJTIwbW9ja3VwfGVufDF8fHx8MTc2NjY4NDg1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Дизайн сайта"
                  className="w-full rounded-2xl"
                />
                <p className="text-sm text-gray-500 mt-3">
                  Процесс разработки концепции сайта
                </p>
              </div>
              <div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1622463097585-cb9229503d96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBwYWNrYWdpbmclMjBvcmFuZ2V8ZW58MXx8fHwxNzY2NzU1ODU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Яркая айдентика"
                  className="w-full rounded-2xl"
                />
                <p className="text-sm text-gray-500 mt-3">
                  Оранжевый акцентный цвет и новая типографика
                </p>
              </div>
            </div>

            <div className="max-w-4xl mb-12">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Для создания яркой идентичности я выбрал Seymour One как основной
                акцидентный шрифт — его ширина и характер дают сильный визуальный
                характер. В пару к нему я поставил рукописный Caveat для акцентных вставок
                и подписей — сочетание даёт контраст настроения и уникальность.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mb-16">
              <div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWduJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NjY3MzcwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Цветовая палитра"
                  className="w-full rounded-2xl"
                />
                <p className="text-sm text-gray-500 mt-3">
                  Рабочий процесс подбора цветовой схемы
                </p>
              </div>
              <div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1675495666895-9091741bfd78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb2RpbmclMjB3ZWJzaXRlfGVufDF8fHx8MTc2Njc0NTc5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Финальная концепция"
                  className="w-full rounded-2xl"
                />
                <p className="text-sm text-gray-500 mt-3">
                  Финальная визуальная концепция сайта
                </p>
              </div>
              <div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1709094703294-6300ed816d1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBzaG9wJTIwbWVudSUyMGRlc2lnbnxlbnwxfHx8fDE3NjY3NTU4NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Макеты"
                  className="w-full rounded-2xl"
                />
                <p className="text-sm text-gray-500 mt-3">
                  Итоговые дизайн-макеты
                </p>
              </div>
            </div>

            <div className="max-w-4xl mb-12">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Был выбран один акцентный цвет — оранжевый. Он поддерживал настроение
                кофейни и добавлял визуальной энергии.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                Новый набор шрифтов и акцентный цвет помогли сформировать более
                узнаваемую идентичность и одновременно сохранили читаемость и фокус на
                продукте.
              </p>
            </div>
          </div>

          {/* How I Created the Website Section */}
          <div className="mb-48">
            <div className="max-w-4xl mb-12">
              <h4 className="text-4xl mb-16">Как я создавал сайт</h4>

              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Для сборки я использовал Figma Make, потому что инструмент позволяет
                генерировать рабочий React-сайт прямо из макета. Это ускоряло цикл
                итераций и давало возможность быстро проверять решения в браузере.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-16">
              <div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1707836868495-3307d371aba4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwZGVzaWduJTIwbW9ja3VwfGVufDF8fHx8MTc2NjY4NDg1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Figma Make"
                  className="w-full rounded-2xl"
                />
                <p className="text-sm text-gray-500 mt-3">
                  Работа над макетом в Figma Make
                </p>
              </div>
              <div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1675495666895-9091741bfd78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb2RpbmclMjB3ZWJzaXRlfGVufDF8fHx8MTc2Njc0NTc5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Код разработки"
                  className="w-full rounded-2xl"
                />
                <p className="text-sm text-gray-500 mt-3">
                  Доработка кода и настройка компонентов
                </p>
              </div>
            </div>

            <div className="max-w-4xl mb-12">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                После нескольких итераций я получил итоговый вариант: Figma Make
                сгенерировал код, который я локально дорабатывал, затем деплоил на GitHub
                Pages. Работа включала ручные правки в коде для точной настройки
                компонентов и сборки.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mb-16">
              <div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWduJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NjY3MzcwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Backend разработка"
                  className="w-full rounded-2xl"
                />
                <p className="text-sm text-gray-500 mt-3">
                  Настройка серверной части на Render
                </p>
              </div>
              <div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1654764450213-f9ac2d1f307a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWxlZ3JhbSUyMGFwcCUyMHBob25lfGVufDF8fHx8MTc2NjcwMDMwNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Telegram бот"
                  className="w-full rounded-2xl"
                />
                <p className="text-sm text-gray-500 mt-3">
                  Telegram-бот для приёма заказов
                </p>
              </div>
              <div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1563382931489-e77a18817459?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBicmFuZGluZyUyMHBhY2thZ2luZ3xlbnwxfHx8fDE3NjY3NTU4NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Визуализация продукта"
                  className="w-full rounded-2xl"
                />
                <p className="text-sm text-gray-500 mt-3">
                  Визуализация продуктов с помощью нейросетей
                </p>
              </div>
            </div>

            <div className="max-w-4xl mb-12">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Для приёма заказов я развернул backend на Render и подключил его к
                статическому фронтенду. В первой версии заявки приходили на почту, но это
                ограничивало доступ нескольких сотрудников к заказам, поэтому решение было
                переработано.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Я создал Telegram-бота, сделал его администратором в канале и связал с
                сервером: теперь заявки поступают напрямую в Telegram-канал, где несколько
                сотрудников могут обрабатывать заказы в реальном времени.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                На бесплатном тарифе Render сервис уходит в спячку при длительном простое,
                поэтому я реализовал UX-решение: пользователю сразу показывается
                подтверждение приёма заказа, а фактическая отправка заявки на сервер
                происходит с небольшой задержкой, когда инстанс просыпается. Это снизило
                ощущение задержки для клиента.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                Поскольку бюджета на фотосъёмку не было, я сделал визуал продукции через
                нейросетевые иллюстрации, используя Nana Banana Pro. Задача заключалась в
                том, чтобы визуально однозначно показать товар и сохранить эстетическую
                целостность сайта.
              </p>
            </div>
          </div>

          {/* Promotion Section */}
          <div className="mb-48">
            <div className="max-w-4xl mb-12">
              <h4 className="text-4xl mb-16">Как я продвигал сайт до его запуска</h4>

              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Перед релизом я сфокусировался на создании доверия и внимания к бренду. Для
                этого подготовил серию развлекательно-познавательных публикаций в
                Telegram-канале «Будем Знакомы», где рассказывал про сорта, обжарку и
                способы приготовления. Контент оформлялся в новой айдентике, благодаря чему
                у аудитории сформировалась визуальная связь между кофейней и будущим
                сайтом.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-16">
              <div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1611926653458-09294b3142bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMGNvbnRlbnR8ZW58MXx8fHwxNzY2NzE0NzU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Контент для соцсетей"
                  className="w-full rounded-2xl"
                />
                <p className="text-sm text-gray-500 mt-3">
                  Публикации в Telegram-канале кофейни
                </p>
              </div>
              <div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1622463097585-cb9229503d96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBwYWNrYWdpbmclMjBvcmFuZ2V8ZW58MXx8fHwxNzY2NzU1ODU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Брендированный контент"
                  className="w-full rounded-2xl"
                />
                <p className="text-sm text-gray-500 mt-3">
                  Брендированный контент в новой айдентике
                </p>
              </div>
            </div>
          </div>

          {/* Launch Section */}
          <div className="mb-48">
            <div className="max-w-4xl mb-12">
              <h4 className="text-4xl mb-16">Анонс сайта и завершение проекта</h4>

              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                К назначенной дате сайт был подготовлен и анонсирован в социальных сетях
                кофейни. На этом этапе моя работа по проекту считалась завершённой: сайт
                был запущен, визуальная система внедрена, процесс онлайн-заказов налажен и
                передан в оперативное управление команды.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-16">
              <div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1675495666895-9091741bfd78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb2RpbmclMjB3ZWJzaXRlfGVufDF8fHx8MTc2Njc0NTc5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Запуск сайта"
                  className="w-full rounded-2xl"
                />
                <p className="text-sm text-gray-500 mt-3">
                  Финальная версия сайта перед запуском
                </p>
              </div>
              <div>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1707836868495-3307d371aba4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwZGVzaWduJTIwbW9ja3VwfGVufDF8fHx8MTc2NjY4NDg1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Анонс в соцсетях"
                  className="w-full rounded-2xl"
                />
                <p className="text-sm text-gray-500 mt-3">
                  Анонс сайта в социальных сетях
                </p>
              </div>
            </div>
          </div>

          {/* Metrics Section */}
          <div className="mb-48">
            <div className="max-w-4xl mb-12">
              <h4 className="text-4xl mb-16">Метрики и статус</h4>

              <p className="text-lg text-gray-700 leading-relaxed">
                На момент подготовки кейса данные по выручке и по оплаченным заказам
                отсутствуют. Полноценное продвижение и тестирование коммерческой гипотезы не
                были проведены, поэтому измеримые показатели по конверсии и доходу пока
                недоступны. В аналитике предусмотрена структура для сбора трафика и событий
                (просмотры карточек, add-to-cart, отправленные заявки) для быстрого старта
                измерений при возобновлении продвижения.
              </p>
            </div>
          </div>

          {/* User Flow Section */}
          <div className="mb-24">
            <div className="max-w-4xl mb-12">
              <h4 className="text-4xl mb-16">Путь пользователя</h4>
            </div>

            <div className="mb-12">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1646617747563-4f080bddf282?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwZmxvdyUyMGRpYWdyYW18ZW58MXx8fHwxNzY2NzA2OTAyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="User flow схема"
                className="w-full rounded-2xl"
              />
              <p className="text-sm text-gray-500 mt-3">
                Путь пользователя: переход из соцсетей → хиро лендинга → карточка товара →
                форма заказа → подтверждение (в Telegram)
              </p>
            </div>

            <div className="mt-16">
              <Button
                onClick={() => window.open('https://example.com', '_blank')}
                className="rounded-full px-8 py-6 bg-black text-white hover:bg-gray-800 transition-all"
              >
                Посмотреть live
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-48 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-8xl mb-16">Обо мне</h2>
          <p className="text-xl text-gray-700 leading-relaxed mb-8">
            Я графический дизайнер с фокусом на создание функциональных материалов для
            бизнеса. Работаю с брендингом, печатными материалами и веб-дизайном.
          </p>
          <p className="text-xl text-gray-700 leading-relaxed">
            Мой подход — сочетание эстетики и практичности. Каждое решение должно не только
            красиво выглядеть, но и решать конкретную бизнес-задачу.
          </p>
        </div>
      </section>

      {/* Contacts Section */}
      <section id="contacts" className="py-48 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-8xl mb-16">Контакты</h2>
          <div className="space-y-6">
            <div className="flex items-center gap-4 text-2xl">
              <Phone className="w-7 h-7" />
              <span>+7 (900) 000-00-00</span>
            </div>
            <div className="flex items-center gap-4 text-2xl">
              <Send className="w-7 h-7" />
              <span>@your_telegram</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-32 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex items-center justify-center">
          <div className="text-9xl">@lechatsergeev</div>
        </div>
      </footer>
    </div>
  );
}
