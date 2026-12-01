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
    const script = document.createElement("script");
    script.type = "module";
    script.textContent = `
      import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';
      mermaid.initialize({ 
        startOnLoad: false, 
        theme: 'base',
        themeVariables: { 
          primaryColor:'#e0e7ff', 
          primaryTextColor:'#1e3a8a',
          primaryBorderColor:'#2563eb', 
          lineColor:'#94a3b8', 
          fontFamily:'Inter, sans-serif' 
        } 
      });
      mermaid.run();
    `;
    document.body.appendChild(script);
  }, []);

  return (
    <>
      {/* 1. HERO */}
      <header style={{ background: "var(--bg)" }}>
        <div className="wrap" style={{ paddingTop: "3.5rem", paddingBottom: "2.5rem" }}>
          <span
            className="tag"
            style={{ background: "#e0e7ff", color: "var(--pri)" }}
          >
            Исследование · декабрь 2026
          </span>
          <h1
            style={{
              fontSize: "2.1rem",
              lineHeight: 1.15,
              fontWeight: 800,
              margin: ".9rem 0 .6rem",
              color: "var(--pri)",
            }}
          >
            Применение ИИ в образовании:
            <br />
            обычный поиск против Deep Research в Qwen
          </h1>
          <p className="muted" style={{ maxWidth: "44rem" }}>
            Сравнение двух режимов на одном промпте, проверка четырёх фактических
            утверждений по первоисточникам и карта инструментов из лекции
            «Искусственный интеллект: роль и значение в образовании» (ЦОПП РД,
            20:47).
          </p>
          <div
            style={{
              marginTop: "1.25rem",
              display: "flex",
              gap: ".6rem",
              flexWrap: "wrap",
            }}
          >
            <a href="#fact" className="btn btn-p">
              Результаты фактчекинга
            </a>
            <a href="#compare" className="btn btn-s">
              Таблица сравнения
            </a>
          </div>
          <div
            className="card"
            style={{
              marginTop: "2rem",
              display: "flex",
              gap: "2rem",
              flexWrap: "wrap",
            }}
          >
            <div>
              <div className="kpi">5</div>
              <div className="muted">разделов — обычный поиск</div>
            </div>
            <div>
              <div className="kpi">7</div>
              <div className="muted">разделов — Deep Research</div>
            </div>
            <div>
              <div className="kpi">4</div>
              <div className="muted">утверждения проверено</div>
            </div>
            <div>
              <div className="kpi">2 / 4</div>
              <div className="muted">не подтверждены полностью</div>
            </div>
            <div>
              <div className="kpi">5</div>
              <div className="muted">критериев сравнения</div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. МЕТОДОЛОГИЯ */}
      <section className="sec">
        <div className="wrap">
          <h2>Методология</h2>
          <p
            className="muted"
            style={{ margin: ".5rem 0 1.25rem", maxWidth: "48rem" }}
          >
            Одна и та же тема задавалась Qwen двумя способами. Сначала — краткий
            информационный обзор в обычном режиме, затем — развёрнутый
            аналитический отчёт в Deep Research. После этого отдельные
            утверждения расширенного отчёта проверялись по независимым
            источникам.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
              gap: "1rem",
            }}
          >
            <div className="card">
              <strong>Обычный поиск</strong>
              <ul
                className="muted"
                style={{ marginTop: ".5rem", paddingLeft: "1.1rem" }}
              >
                <li>
                  5 тематических частей: технологии, примеры, преимущества,
                  риски, перспективы
                </li>
                <li>
                  Примеры: Khanmigo, Duolingo, Яндекс.Учебник, решения
                  СберОбразования
                </li>
                <li>
                  Источники — внутренние маркеры вида [[72]], [[20]]; названий и
                  URL нет
                </li>
              </ul>
            </div>
            <div className="card">
              <strong>Deep Research</strong>
              <ul
                className="muted"
                style={{ marginTop: ".5rem", paddingLeft: "1.1rem" }}
              >
                <li>
                  7 разделов, включая исследования, международный и российский
                  опыт
                </li>
                <li>
                  Примеры: Gradescope, Khanmigo, Duolingo Max, EU AI Act
                </li>
                <li>
                  Отдельный список источников: UNESCO, OECD, NBER, право ЕС,
                  ведомства РФ
                </li>
              </ul>
            </div>
          </div>
          <p className="muted" style={{ marginTop: "1rem", fontSize: ".82rem" }}>
            Ограничение метода: сравнение относится к двум конкретным ответам и
            не доказывает, что один режим всегда лучше другого. Исходный
            результат Deep Research был получен текстовым файлом; PDF-экспорт
            прикладывается отдельно, если этого требует чек-лист.
          </p>
        </div>
      </section>

      {/* 3. СРАВНЕНИЕ */}
      <section className="sec" id="compare">
        <div className="wrap">
          <h2>Сравнение по пяти критериям</h2>
          <div style={{ overflowX: "auto", marginTop: "1.25rem" }}>
            <table>
              <thead>
                <tr>
                  <th>Критерий</th>
                  <th>Обычный поиск</th>
                  <th>Deep Research</th>
                  <th>Оценка</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <b>Полнота</b>
                  </td>
                  <td>Все 5 вопросов запроса, обзор краткий</td>
                  <td>
                    Те же темы + исследования, международный и российский опыт
                  </td>
                  <td>DR для комплексной работы; обычный — для первичного обзора</td>
                </tr>
                <tr>
                  <td>
                    <b>Глубина</b>
                  </td>
                  <td>Тезисы компактно, механизмы раскрыты ограниченно</td>
                  <td>
                    Разделение по группам пользователей, ИИ-тьюторы,
                    предиктивная аналитика
                  </td>
                  <td>DR шире, но часть выводов обобщена</td>
                </tr>
                <tr>
                  <td>
                    <b>Актуальность</b>
                  </td>
                  <td>Заявлен период 2024–2026, библиографии нет</td>
                  <td>
                    Отчёт датирован декабрём 2026, есть NBER-2026; часть данных
                    — UNESCO 2023
                  </td>
                  <td>Дата отчёта не гарантирует свежесть каждого факта</td>
                </tr>
                <tr>
                  <td>
                    <b>Достоверность</b>
                  </td>
                  <td>Ссылки — числовые маркеры, проверка затруднена</td>
                  <td>
                    Авторитетные организации, но ссылки общи; найдены 1 ошибка и
                    1 неподтверждённый тезис
                  </td>
                  <td>Оба ответа требуют фактчекинга</td>
                </tr>
                <tr>
                  <td>
                    <b>Структурированность</b>
                  </td>
                  <td>5 разделов + заключение, удобно как конспект</td>
                  <td>7 разделов + нумерованный список источников</td>
                  <td>DR для отчёта; обычный — для справки</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. ФАКТЧЕКИНГ */}
      <section className="sec" id="fact">
        <div className="wrap">
          <h2>Фактчекинг: что выдержало проверку</h2>
          <p
            className="muted"
            style={{ margin: ".5rem 0 1.25rem", maxWidth: "48rem" }}
          >
            «Подтверждено» — источник прямо поддерживает тезис; «частично» —
            основа верна, формулировку надо уточнить; «не подтверждено» —
            положение не удалось подтвердить указанным источником.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
              gap: "1rem",
            }}
          >
            <div className="card">
              <span className="tag ok">Подтверждено с оговорками</span>
              <p style={{ marginTop: ".6rem" }}>
                <b>Khanmigo: +1,3 процентильного ранга за триместр</b>
              </p>
              <p className="muted" style={{ fontSize: ".85rem" }}>
                Двухлетний кластерный РКИ в 18 школах Теннесси. Оговорки
                авторов: прирост сопоставим с практикой на Khan Academy без ИИ,
                тьютор использовался нечасто. Уникальный эффект ИИ не доказан.
              </p>
              <p style={{ fontSize: ".78rem", marginTop: ".5rem" }}>
                <a
                  href="https://www.nber.org/papers/w35620"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  NBER WP 35620, Oreopoulos & Low, 2026
                </a>
              </p>
            </div>
            <div className="card">
              <span className="tag mid">Частично подтверждено</span>
              <p style={{ marginTop: ".6rem" }}>
                <b>EU AI Act: высокий риск и запрет распознавания эмоций</b>
              </p>
              <p className="muted" style={{ fontSize: ".85rem" }}>
                Регламент (ЕС) 2024/1689 относит к высокому риску системы для
                зачисления, оценки результатов, определения уровня и мониторинга
                поведения на тестах; распознавание эмоций в учебных заведениях
                запрещено, кроме медицинских целей и целей безопасности.
                Обобщать запрет на любой анализ эмоций или объявлять все
                образовательные ИИ-системы высокорисковыми нельзя.
              </p>
              <p style={{ fontSize: ".78rem", marginTop: ".5rem" }}>
                <a
                  href="https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  EUR-Lex, ст. 5(1)(f), прил. III
                </a>
              </p>
            </div>
            <div className="card">
              <span className="tag no">Не подтверждено</span>
              <p style={{ marginTop: ".6rem" }}>
                <b>UNESCO: «менее 10% школ имеют инфраструктуру»</b>
              </p>
              <p className="muted" style={{ fontSize: ".85rem" }}>
                Фактически: менее 10% опрошенных школ и университетов
                разработали институциональные правила по генеративному ИИ (опрос
                май 2023, 450+ учреждений). Показатель относится к правилам, а
                не к инфраструктуре стран с низким доходом — перепутаны предмет
                и смысл.
              </p>
              <p style={{ fontSize: ".78rem", marginTop: ".5rem" }}>
                <a
                  href="https://www.unesco.org/en/articles/unesco-survey-less-10-schools-and-universities-have-formal-guidance-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  UNESCO, 01.06.2023 (обновл. 18.09.2024)
                </a>
              </p>
            </div>
            <div className="card">
              <span className="tag no">Не подтверждено</span>
              <p style={{ marginTop: ".6rem" }}>
                <b>РФ: «Концепция утверждена в 2024 году»</b>
              </p>
              <p className="muted" style={{ fontSize: ".85rem" }}>
                Подтверждается создание рабочей группы по применению ИИ в
                образовании (11.06.2024). Сообщения 2026 года говорят о
                разработке концепции и методических рекомендаций. Утверждать
                утверждение документа в 2024 году оснований нет — формулировку
                следует исключить или заменить.
              </p>
              <p style={{ fontSize: ".78rem", marginTop: ".5rem" }}>
                <a
                  href="https://edu.gov.ru/press/8564/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Минпросвещения России, 11.06.2024
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ДИАГРАММА */}
      <section className="sec">
        <div className="wrap">
          <h2>Ландшафт инструментов ИИ в образовании</h2>
          <p
            className="muted"
            style={{ margin: ".5rem 0 1.25rem", maxWidth: "48rem" }}
          >
            Классификация по материалам лекции (Задание 2). Названия, версии и
            тарифы переданы как сведения лекции и не являются независимой
            проверкой актуальности.
          </p>
          <pre
            className="mermaid"
            style={{
              background: "var(--bg)",
              border: "1px dashed #cbd5e1",
              borderRadius: "14px",
              padding: "1rem",
              overflow: "auto",
            }}
          >
            {`mindmap
  root((Искусственный интеллект в образовании))
    Роль ИИ
      Поддержка педагога
      Самостоятельная работа
    Учебные помощники
      Кеша
      Ядвига
      Duolingo
      Ask Code
    Информация и тексты
      ChatGPT
      Copilot
      Qwen
      Proplex AI
      Каспер ИИ
    Создание материалов
      Gamma
      AI Slides
      Презентариум
      Сократик
    Изображения
      Imaginary
      Кандинский 5.0
    Российские решения
      Яндекс GPT
      GigaChat
      Бегемот AI
      Camp AI
    Осознанное применение
      Проверка ответов
      Роль учителя сохраняется`}
          </pre>
          <p className="muted" style={{ fontSize: ".78rem", marginTop: ".6rem" }}>
            Если схема не отобразилась — замените блок тегом &lt;img&gt; с
            PNG-экспортом менткарты из Задания 2.
          </p>
        </div>
      </section>

      {/* 6. ВЫВОДЫ */}
      <section className="sec">
        <div className="wrap">
          <h2>Выводы и рекомендации</h2>
          <ol
            style={{
              marginTop: "1rem",
              paddingLeft: "1.3rem",
              lineHeight: 1.7,
            }}
          >
            <li>
              Обычный поиск Qwen эффективен для быстрого знакомства с темой;
              Deep Research — для развёрнутой работы с исследовательским и
              нормативным контекстом.
            </li>
            <li>
              Развёрнутость отчёта не означает подтверждённости его положений: 2
              из 4 проверенных утверждений оказались неточными или
              неподтверждёнными.
            </li>
            <li>
              Любое существенное число и нормативную ссылку нужно сверять с
              первоисточником — встроенные фильтры снижают риск галлюцинаций, но
              не устраняют его.
            </li>
            <li>
              ИИ — вспомогательный инструмент: он снимает рутину (поиск,
              конспект, презентация), но ответственность за содержание,
              оценивание и поддержку учащихся остаётся за педагогом и автором
              работы.
            </li>
          </ol>
          <blockquote
            className="card"
            style={{ marginTop: "1.25rem" }}
          >
            «ИИ не должен заменять педагога. Его роль — дополнять работу
            учителя, освобождая время для сопровождения и взаимодействия с
            учениками. Результаты нейросетей требуют проверки».
            <div
              className="muted"
              style={{ fontSize: ".8rem", marginTop: ".4rem" }}
            >
              — из конспекта лекции
            </div>
          </blockquote>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer style={{ background: "var(--pri)", color: "#e2e8f0" }}>
        <div
          className="wrap"
          style={{
            padding: "2.5rem 1.25rem",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
            gap: "1.5rem",
          }}
        >
          <div>
            <b style={{ color: "#fff" }}>Маркировка использования ИИ</b>
            <p style={{ fontSize: ".82rem", marginTop: ".5rem" }}>
              Для подготовки сайта использовались: Qwen (обычный режим — план;
              режим «Веб-разработка» — вёрстка), Mermaid.js — схема из Задания
              2, сервисы транскрибации — на этапе подготовки конспекта лекции.
              Фактчекинг, тексты и финальная редактура выполнены автором.
              Вымышленные показатели в макет не включались.
            </p>
          </div>
          <div>
            <b style={{ color: "#fff" }}>Источники проверки</b>
            <ul style={{ fontSize: ".82rem", marginTop: ".5rem", paddingLeft: "1rem" }}>
              <li>UNESCO — формальные правила по ИИ в учреждениях (2023/2024)</li>
              <li>Регламент (ЕС) 2024/1689 — EUR-Lex</li>
              <li>Oreopoulos, Low — NBER Working Paper 35620 (2026)</li>
              <li>Минпросвещения России — сообщение от 11.06.2024</li>
            </ul>
          </div>
          <div>
            <b style={{ color: "#fff" }}>О работе</b>
            <p style={{ fontSize: ".82rem", marginTop: ".5rem" }}>
              Задание 3 · «Школа 21» · Тема: применение ИИ в образовании. Ссылка
              на исходное исследование — в поле сдачи.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
