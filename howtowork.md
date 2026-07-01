# Chat bot — Как работи приложението

Малко **Vite + React 19** приложение: прост **чатбот**, който отговаря на съобщения
на базата на съвпадение по ключови думи. Няма AI, няма бекенд — цялата логика работи
локално в браузъра.

---

## 📁 Структура на проекта

```
testApp/
├─ index.html            # входна точка на Vite
├─ package.json          # зависимости и скриптове
├─ vite.config.js        # конфигурация на Vite
└─ src/
   ├─ main.jsx           # монтира <App /> в DOM
   ├─ App.jsx            # държи state-а със съобщенията
   ├─ App.css            # стилове
   ├─ Common/
   │  └─ chatbot.js      # „мозъкът" на бота — логиката за отговорите
   └─ components/
      ├─ ChatInput.jsx   # поле за писане + бутон Send
      ├─ ChatMessages.jsx# списък със съобщения
      └─ ChatMessage.jsx # едно съобщение (user / robot)
```

| Файл | Роля |
|------|------|
| `App.jsx` | Държи state-а с всички съобщения (`chatMessagesData`) и рендерира input + списъка |
| `ChatInput.jsx` | Поле за писане + бутон Send; добавя съобщението на потребителя и отговора на бота |
| `ChatMessages.jsx` | Мапва масива със съобщения към отделни `ChatMessage` |
| `ChatMessage.jsx` | Едно съобщение — стилизира се различно за `user` vs `robot` + аватар |
| `Common/chatbot.js` | Логиката за отговорите на бота |

---

## 🔄 Поток на данните

1. **`App.jsx`** създава state `chatMessagesData` (масив от съобщения) чрез `useState([])`.
2. Подава `chatMessagesData` и `setChatMessagesData` надолу към `ChatInput` и `ChatMessages`.
3. Когато потребителят напише текст и натисне **Send**, `ChatInput`:
   - добавя обект със съобщението на потребителя (`sender: "user"`),
   - взима отговор от бота чрез `Chatbot.getResponse(...)`,
   - добавя и отговора на бота (`sender: "robot"`) в масива.
4. `ChatMessages` реагира на промяната на state-а и рендерира по един `ChatMessage`
   за всеки елемент от масива.

```
Потребител пише → ChatInput.sendMessage()
     │
     ├─► добавя {sender:"user"} в chatMessagesData
     │
     ├─► Chatbot.getResponse(text)  →  отговор
     │
     └─► добавя {sender:"robot"} в chatMessagesData
                    │
                    ▼
        ChatMessages рендерира всички съобщения
```

---

## 🧠 Как мисли ботът (`Common/chatbot.js`)

1. **Предефинирани отговори** (`defaultResponses`):
   - поздрав (`hello hi`)
   - `how are you`
   - **flip a coin** 🪙 — връща heads/tails на случаен принцип
   - **roll a dice** 🎲 — връща число 1–6
   - **what is the date today** 📅 — връща днешната дата
   - `thank` — учтив отговор

2. **Съпоставяне на съобщението** — не търси точно съвпадение, а колко си приличат
   текстовете чрез алгоритъм със **биграми** (`compareTwoStrings`):
   - разбива всеки текст на двойки съседни символи (биграми),
   - брои колко от тях съвпадат,
   - дава оценка между `0` (нищо общо) и `1` (идентични).

3. **Избор на отговор** (`getResponse`):
   - ако съобщението е празно → `emptyMessageResponse`
   - намира най-близката позната фраза (`stringSimilarity`)
   - ако най-добрата оценка е **≤ 0.3** → „не разбрах" (`unsuccessfulResponse`)
   - иначе връща съответния отговор; ако отговорът е функция (напр. хвърляне на зар),
     я извиква и връща резултата.

4. **`getResponseAsync`** — обвива `getResponse` в `Promise` с `setTimeout` 1 сек.,
   за да имитира „мислене". *(В момента UI-ят използва синхронния `getResponse`.)*

---

## ▶️ Стартиране

```bash
npm install      # инсталира зависимостите
npm run dev      # стартира dev сървъра (Vite)
npm run build    # прод билд в dist/
npm run preview  # преглед на прод билда
npm run lint     # проверка с ESLint
```

---

## 💡 Идеи за подобрение

- **Уникални id-та** — сега се генерират с `Math.random() * 100` (0–99), което може да
  доведе до дублирани React `key`. По-добре `crypto.randomUUID()` или брояч.
- **Enter за пращане** — в момента трябва да се кликне бутонът; липсва `onKeyDown` /
  `<form onSubmit>`.
- **Async отговори** — `getResponseAsync` вече е готов; може да се включи typing индикатор.
- **Локални аватари** — сега сочат към външни URL-и, които може да изчезнат; по-добре в `public/`.
- **`addResponses`** — има готов механизъм за добавяне на нови команди, но още не се използва.
