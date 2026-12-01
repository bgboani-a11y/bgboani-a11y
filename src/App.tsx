import { useEffect } from "react";

declare global {
  interface Window {
    mermaid: {
      initialize: (config: Record<string, unknown>) => void;
      run: () => Promise<void>;
    };
  }
}

export default function App() {
  useEffect(() => {
    if (window.mermaid) {
      window.mermaid.initialize({
        startOnLoad: true,
        theme: "base",
        themeVariables: {
          primaryColor: "#1e3a8a",
          primaryTextColor: "#ffffff",
          primaryBorderColor: "#1e3a8a",
          lineColor: "#64748b",
          secondaryColor: "#f3f4f6",
          tertiaryColor: "#ffffff",
          fontSize: "14px",
        },
      });
    }
  }, []);

  return (
    <div className="bg-white text-gray-900 font-sans">
      {/* Блок 1: Титульный */}
      <section className="min-h-screen flex items-center justify-center px-6 py-16 border-b border-gray-200 bg-[#f3f4f6]">
        <div className="max-w-4xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-[#1e3a8a] mb-6 leading-tight">
            Искусственный интеллект в образовании
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 font-light">
            Исследование эффективности, нормативного регулирования и инфраструктуры
          </p>
          <div className="text-sm text-gray-500 space-y-1">
            <p>Аналитический обзор и фактчекинг ключевых утверждений</p>
            <p>2024–2026</p>
          </div>
        </div>
      </section>

      {/* Блок 2: Введение */}
      <section className="px-6 py-16 bg-[#f3f4f6]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-8">
            Актуальность
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-gray-800">
            <p>
              Искусственный интеллект трансформирует образовательный ландшафт: от
              адаптивных платформ обучения до автоматизированной оценки знаний.
              Однако вокруг внедрения ИИ в образование существует множество
              утверждений — часть из них подтверждается исследованиями, часть
              требует уточнения, а некоторые не соответствуют действительности.
            </p>
            <p>
              Данный материал представляет собой систематический анализ ключевых
              заявлений о влиянии ИИ на образование, основанный на академических
              исследованиях, нормативных документах и данных международных
              организаций.
            </p>
            <div className="bg-white p-6 border-l-4 border-[#1e3a8a]">
              <h3 className="font-semibold text-[#1e3a8a] mb-3">
                Ключевые вопросы исследования:
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Какова реальная эффективность ИИ-инструментов в обучении?</li>
                <li>
                  Как регулируется использование ИИ в образовании на
                  международном и национальном уровнях?
                </li>
                <li>
                  Готова ли образовательная инфраструктура к массовому внедрению
                  ИИ?
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Блок 3: Методология */}
      <section className="px-6 py-16 border-b border-gray-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-8">
            Методология
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-gray-800">
            <p>Анализ основан на трёх группах источников:</p>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="bg-[#f3f4f6] p-6">
                <h3 className="font-semibold text-[#1e3a8a] mb-3">
                  Академические исследования
                </h3>
                <p className="text-gray-700">
                  Рецензируемые публикации, рабочие статьи NBER, экспериментальные
                  данные по эффективности ИИ-инструментов
                </p>
              </div>
              <div className="bg-[#f3f4f6] p-6">
                <h3 className="font-semibold text-[#1e3a8a] mb-3">
                  Нормативные документы
                </h3>
                <p className="text-gray-700">
                  EU AI Act, рекомендации UNESCO, национальные стратегии и
                  концепции развития ИИ в образовании
                </p>
              </div>
              <div className="bg-[#f3f4f6] p-6">
                <h3 className="font-semibold text-[#1e3a8a] mb-3">
                  Статистические данные
                </h3>
                <p className="text-gray-700">
                  Отчёты международных организаций, данные по инфраструктурной
                  готовности образовательных учреждений
                </p>
              </div>
            </div>
            <p className="mt-8">
              Каждое ключевое утверждение проверено по принципу фактчекинга с
              присвоением статуса подтверждения:{" "}
              <span className="font-semibold text-green-700">подтверждено</span>,{" "}
              <span className="font-semibold text-yellow-700">
                частично подтверждено
              </span>
              , или{" "}
              <span className="font-semibold text-red-700">не подтверждено</span>.
            </p>
          </div>
        </div>
      </section>

      {/* Блок 4: Фактчекинг */}
      <section className="px-6 py-16 bg-[#f3f4f6]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-12 text-center">
            Фактчекинг ключевых утверждений
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Карточка 1: Khanmigo — Зелёный */}
            <div className="bg-white p-6 border-l-4 border-green-600">
              <div className="flex items-start justify-between mb-4 gap-4">
                <h3 className="text-xl font-semibold text-gray-900 flex-1">
                  Khanmigo: +1,3 процентильного ранга за триместр
                </h3>
                <span className="shrink-0 px-3 py-1 bg-green-100 text-green-800 text-sm font-semibold rounded">
                  Подтверждено с оговорками
                </span>
              </div>
              <div className="text-gray-700 mb-4 space-y-3">
                <p>
                  Исследование NBER (Working Paper 35620, Oreopoulos et al., 2026):
                </p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Назначение Khanmigo повышает математические достижения на 1,3 национальных процентильных ранга за триместр</li>
                  <li>Эффект составляет 0,06–0,08 SD за учебный год</li>
                  <li>Исследование: 18 средних школ Теннесси, 2024–2026</li>
                </ul>
              </div>
              <div className="text-sm text-gray-600 border-t border-gray-200 pt-4">
                <p className="font-semibold mb-2">Критические оговорки:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>
                    <strong>Низкая частота использования:</strong> лишь 17% сессий с ошибками задействовали Khanmigo — эффект измерен при ограниченной интенсивности
                  </li>
                  <li>
                    <strong>Сопоставимость с контролем:</strong> контрольная группа имела доступ к другим цифровым ресурсам; абсолютный выигрыш относительно практики без ИИ может быть меньше заявленного
                  </li>
                  <li>
                    <strong>Контекстуальная специфичность:</strong> результаты получены в средних школах США и могут не воспроизводиться в иных образовательных системах
                  </li>
                  <li>
                    <strong>Эффект назначения (ITT):</strong> измерялось влияние предложения инструмента, а не фактического использования — real-world эффект при системном внедрении неясен
                  </li>
                </ul>
              </div>
              <a
                href="https://www.nber.org/papers/w35620"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 text-[#1e3a8a] hover:underline text-sm"
              >
                → NBER Paper w35620
              </a>
            </div>

            {/* Карточка 2: EU AI Act — Жёлтый */}
            <div className="bg-white p-6 border-l-4 border-yellow-500">
              <div className="flex items-start justify-between mb-4 gap-4">
                <h3 className="text-xl font-semibold text-gray-900 flex-1">
                  EU AI Act: высокий риск и запрет распознавания эмоций
                </h3>
                <span className="shrink-0 px-3 py-1 bg-yellow-100 text-yellow-800 text-sm font-semibold rounded">
                  Частично подтверждено
                </span>
              </div>
              <p className="text-gray-700 mb-4">
                Регламент EU AI Act (2024/1689) действительно классифицирует ИИ в
                образовании как систему высокого риска и запрещает использование
                ИИ для распознавания эмоций в определённых контекстах.
              </p>
              <div className="text-sm text-gray-600 border-t border-gray-200 pt-4">
                <p className="font-semibold mb-2">Уточнение:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>
                    Запрет на распознавание эмоций касается конкретных сценариев
                  </li>
                  <li>
                    Не все системы ИИ в образовании подпадают под категорию
                    высокого риска
                  </li>
                  <li>Регламент вступает в силу поэтапно в 2024–2026 гг.</li>
                </ul>
              </div>
              <a
                href="https://eur-lex.europa.eu/eli/reg/2024/1689"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 text-[#1e3a8a] hover:underline text-sm"
              >
                → EUR-Lex 32024R1689
              </a>
            </div>

            {/* Карточка 3: UNESCO — Красный */}
            <div className="bg-white p-6 border-l-4 border-red-600">
              <div className="flex items-start justify-between mb-4 gap-4">
                <h3 className="text-xl font-semibold text-gray-900 flex-1">
                  UNESCO: менее 10% школ имеют инфраструктуру
                </h3>
                <span className="shrink-0 px-3 py-1 bg-red-100 text-red-800 text-sm font-semibold rounded">
                  Не подтверждено
                </span>
              </div>
              <p className="text-gray-700 mb-4">
                Утверждение о том, что «менее 10% школ имеют инфраструктуру для
                ИИ» не найдено в документах UNESCO в такой формулировке.
              </p>
              <div className="text-sm text-gray-600 border-t border-gray-200 pt-4">
                <p className="font-semibold mb-2">Фактически:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>
                    Менее 10% учреждений имеют <strong>правила по генеративному ИИ</strong>
                  </li>
                  <li>Это касается политик, а не технической инфраструктуры</li>
                  <li>
                    Разрыв между наличием технологий и регламентов использования
                  </li>
                </ul>
              </div>
              <a
                href="https://www.unesco.org/en/artificial-intelligence/education"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 text-[#1e3a8a] hover:underline text-sm"
              >
                → UNESCO AI &amp; Education
              </a>
            </div>

            {/* Карточка 4: Концепция ИИ в РФ — Красный */}
            <div className="bg-white p-6 border-l-4 border-red-600">
              <div className="flex items-start justify-between mb-4 gap-4">
                <h3 className="text-xl font-semibold text-gray-900 flex-1">
                  Концепция ИИ в образовании утверждена в РФ в 2024
                </h3>
                <span className="shrink-0 px-3 py-1 bg-red-100 text-red-800 text-sm font-semibold rounded">
                  Не подтверждено
                </span>
              </div>
              <p className="text-gray-700 mb-4">
                Отдельная «Концепция ИИ в образовании» не утверждалась в 2024
                году в качестве самостоятельного документа.
              </p>
              <div className="text-sm text-gray-600 border-t border-gray-200 pt-4">
                <p className="font-semibold mb-2">Фактически:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>
                    Национальная стратегия развития ИИ до 2030 (утверждена в
                    2019, обновлена в 2024)
                  </li>
                  <li>
                    Минпросвещения разрабатывает отдельные инициативы по ИИ в
                    образовании
                  </li>
                  <li>
                    Единый концептуальный документ по ИИ в образовании отсутствует
                  </li>
                </ul>
              </div>
              <a
                href="https://edu.gov.ru"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 text-[#1e3a8a] hover:underline text-sm"
              >
                → Минпросвещения России
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Блок 5: Менткарта */}
      <section className="px-6 py-16 border-b border-gray-200">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-8 text-center">
            Системная карта: ИИ в образовании
          </h2>
          <p className="text-center text-gray-700 mb-12 text-lg">
            Взаимосвязь ключевых аспектов: исследования, регулирование,
            инфраструктура и практика
          </p>
          <div className="bg-[#f3f4f6] p-4 md:p-8 overflow-x-auto">
            <pre className="mermaid">
              {`mindmap
  root(("ИИ в образовании"))
    Исследования
      Khanmigo NBER 35620
        ("+1.3 перцентиль")
        ("18 школ Теннесси")
        ("2024-2026")
      Эффективность
        ("Адаптивное обучение")
        ("Персонализация")
        ("Автоматизация оценки")
    Регулирование
      ("EU AI Act 2024/1689")
        ("Высокий риск в образовании")
        ("Запрет распознавания эмоций")
        ("Поэтапное внедрение")
      UNESCO
        ("Менее 10% с правилами")
        ("Этические рекомендации")
        ("Глобальные стандарты")
      Россия
        ("Нацстратегия ИИ до 2030")
        ("Инициативы Минпросвещения")
        ("Нет единой концепции")
    Инфраструктура
      ("Техническая готовность")
        ("Оборудование")
        ("Сети и подключение")
        ("Платформы")
      ("Кадровая готовность")
        ("Подготовка учителей")
        ("Цифровые компетенции")
        ("Методическая поддержка")
    Практика
      Инструменты
        ("Khanmigo")
        ("Адаптивные платформы")
        ("Системы проверки")
      ("Сценарии использования")
        ("Репетиторство")
        ("Обратная связь")
        ("Администрирование")
    Вызовы
      Этические
        ("Конфиденциальность")
        ("Предвзятость алгоритмов")
        ("Цифровое неравенство")
      Организационные
        ("Отсутствие политик")
        ("Недостаток финансирования")
        ("Сопротивление изменениям")`}
            </pre>
          </div>
        </div>
      </section>

      {/* Блок 6: Выводы */}
      <section className="px-6 py-16 bg-[#f3f4f6]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-8">
            Выводы и рекомендации
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-gray-800">
            <div className="bg-white p-6 border-l-4 border-[#1e3a8a]">
              <h3 className="font-semibold text-[#1e3a8a] mb-3">
                1. Эффективность ИИ подтверждена, но требует контекста
              </h3>
              <p className="text-gray-700">
                Исследования показывают положительный эффект ИИ-инструментов
                (Khanmigo: +1,3 перцентильного ранга), однако результаты зависят
                от интенсивности использования и образовательного контекста.
              </p>
            </div>

            <div className="bg-white p-6 border-l-4 border-[#1e3a8a]">
              <h3 className="font-semibold text-[#1e3a8a] mb-3">
                2. Регулирование развивается, но отстаёт от технологий
              </h3>
              <p className="text-gray-700">
                EU AI Act устанавливает важные рамки, однако менее 10% учреждений
                имеют внутренние правила по использованию генеративного ИИ.
                Необходима разработка локальных политик.
              </p>
            </div>

            <div className="bg-white p-6 border-l-4 border-[#1e3a8a]">
              <h3 className="font-semibold text-[#1e3a8a] mb-3">
                3. Инфраструктурный разрыв: технологии vs. политики
              </h3>
              <p className="text-gray-700">
                Разрыв между наличием технических возможностей и наличием
                регламентов использования создаёт риски неэтичного применения ИИ.
                Приоритет — разработка этических стандартов и обучение педагогов.
              </p>
            </div>

            <div className="bg-white p-6 border-l-4 border-[#1e3a8a]">
              <h3 className="font-semibold text-[#1e3a8a] mb-3">
                4. Критическая оценка информации
              </h3>
              <p className="text-gray-700">
                Многие распространённые утверждения об ИИ в образовании требуют
                проверки. Необходима опора на рецензируемые исследования и
                официальные документы, а не на медиа-нарративы.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Блок 7: Источники и подвал */}
      <footer className="px-6 py-16 border-t border-gray-200 bg-[#f3f4f6]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-8">
            Источники
          </h2>
          <ul className="space-y-4 text-gray-700 mb-12 text-base leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-[#1e3a8a] font-semibold mt-0.5">1.</span>
              <a
                href="https://www.nber.org/papers/w35620"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1e3a8a] hover:underline"
              >
                nber.org/papers/w35620 — Oreopoulos P. et al. &laquo;One Click
                Away: AI Tutoring with Khanmigo in a Two-Year School
                Experiment&raquo;, NBER Working Paper 35620, 2026
              </a>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#1e3a8a] font-semibold mt-0.5">2.</span>
              <a
                href="https://eur-lex.europa.eu/eli/reg/2024/1689"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1e3a8a] hover:underline"
              >
                eur-lex.europa.eu — Regulation (EU) 2024/1689 (32024R1689), AI
                Act, European Parliament and of the Council
              </a>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#1e3a8a] font-semibold mt-0.5">3.</span>
              <a
                href="https://www.unesco.org/en/artificial-intelligence/education"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1e3a8a] hover:underline"
              >
                unesco.org — Artificial Intelligence in Education
              </a>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#1e3a8a] font-semibold mt-0.5">4.</span>
              <a
                href="https://edu.gov.ru"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1e3a8a] hover:underline"
              >
                edu.gov.ru — Министерство просвещения Российской Федерации
              </a>
            </li>
          </ul>

          <div className="border-t border-gray-300 pt-8 space-y-4">
            <div className="bg-white p-6 border-l-4 border-[#1e3a8a]">
              <p className="text-sm font-semibold text-[#1e3a8a] mb-2">
                Маркировка ИИ
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">
                Для генерации сайта использовался Qwen (режим Веб-разработка);
                диаграмма — Mermaid.js; фактчекинг и редактура выполнены
                автором.
              </p>
            </div>
            <p className="text-xs text-gray-500">
              Материал подготовлен в информационных целях. Все утверждения
              проверены по указанным источникам. Дата последней проверки: 2026.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
