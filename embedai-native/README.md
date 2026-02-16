# ✨ embedai

> **Native primitives for building beautiful AI chat experiences in React Native**

---

<div align="center">

**⚡ Native Performance · 🧠 AI-First UX · 📱 Mobile Optimized**

</div>

---

## 🧠 Overview

**embedai** is a **native-powered chat UI engine** built specifically for **AI-first mobile applications**.

It gives developers **low-level primitives** to create **fast, fluid, keyboard-aware chat interfaces** that feel **truly native** — not webviews, not hacks.

---

## 🎯 Built For

* 🤖 AI assistants
* 🧠 copilots
* 💬 conversational apps
* 🧩 agent interfaces
* 🔮 multimodal chat systems

---

## ⚙️ Core Idea

Most chat UI libraries are built for **messaging apps**.

**embedai is built for AI.**

That means:

* streaming messages
* dynamic cell heights
* composer overlays
* keyboard physics
* long threads
* system + user message types

---

## 🏗 Architecture

```
React Native App
     │
     ▼
embedai Primitives
     │
     ▼
Nitro Native Module
     │
     ▼
UIKit Scroll Engine (iOS)
```

➡️ Result: **buttery smooth 60fps AI chat UI**

---

## 🧩 Primitives

| Component       | Description                                  |
| --------------- | -------------------------------------------- |
| `Embedai`       | Main container controlling scroll + keyboard |
| `EmbedaiCell`   | Message wrapper with layout intelligence     |
| `EmbedaiFooter` | Floating composer container                  |
| `useEmbedaiRef` | Imperative scroll & control API              |

---

## 🚀 Installation

```bash
npm install embedai react-native-nitro-modules
```

Then rebuild your native app:

```bash
npx expo prebuild
```

---

## ⚡ Quick Start

### 1️⃣ Basic Chat

```tsx
import { Embedai, EmbedaiCell } from 'embedai';

export function ChatScreen({ messages }) {
  return (
    <Embedai style={{ flex: 1 }}>
      <ScrollView>
        {messages.map((message, index) => (
          <EmbedaiCell
            key={message.id}
            index={index}
            isLast={index === messages.length - 1}
          >
            <Message message={message} />
          </EmbedaiCell>
        ))}
      </ScrollView>
    </Embedai>
  );
}
```

---

### 2️⃣ Floating Composer

```tsx
import { Embedai, EmbedaiFooter } from 'embedai';
import { KeyboardStickyView } from 'react-native-keyboard-controller';

<Embedai style={{ flex: 1 }}>
  <ScrollView>{/* messages */}</ScrollView>

  <KeyboardStickyView offset={{ opened: 0, closed: -bottomInsetPadding }}>
    <EmbedaiFooter style={{ position: 'absolute', inset: 0, top: 'auto' }}>
      <Composer />
    </EmbedaiFooter>
  </KeyboardStickyView>
</Embedai>
```

---

### 3️⃣ Imperative Control

```tsx
import { useEmbedaiRef } from 'embedai';

const embedai = useEmbedaiRef();

// Scroll to bottom
embedai.current?.scrollToEnd(true);

// Scroll to a specific message
embedai.current?.scrollToIndexWhenBlankSizeReady(index, true);
```

---

### 4️⃣ Scroll-To-Bottom Button

```tsx
<Embedai onScrolledNearEndChange={setIsNearEnd}>
  {!isNearEnd && (
    <Button onPress={() => embedai.current?.scrollToEnd(true)} />
  )}
</Embedai>
```

---

## 🧠 Key Features

* ⚡ Native UIKit scrolling
* 🧷 keyboard-aware layout system
* 📏 dynamic cell measurement
* 🧲 auto scroll-to-end logic
* 🪶 lightweight Nitro modules
* 💬 floating composer support
* 🔁 smooth content shifting on keyboard open
* 🎯 near-end detection API

---

## 📊 Feature Comparison

| Feature                    | embedai | FlatList Chat | WebView Chat |
| -------------------------- | ------- | ------------- | ------------ |
| Native scroll physics      | ✅       | ⚠️            | ❌            |
| Keyboard awareness         | ✅       | ⚠️            | ❌            |
| Floating composer          | ✅       | ⚠️            | ❌            |
| AI streaming friendly      | ✅       | ❌             | ⚠️           |
| Performance (long threads) | ✅       | ⚠️            | ❌            |

---

## 🔌 API Snapshot

### `Embedai`

Core container handling:

* scroll orchestration
* keyboard transitions
* footer layout shifts
* near-end detection

---

### `EmbedaiCell`

Provides:

* index tracking
* layout measurement
* scroll targeting

---

### `EmbedaiFooter`

Handles:

* floating composer
* content-under scrolling
* height tracking

---

### `useEmbedaiRef`

Imperative control:

```ts
scrollToEnd(animated?: boolean)
scrollToIndexWhenBlankSizeReady(index, animated?, waitForKeyboard?)
```

---

## 🧪 Status

> 🚧 **Alpha Preview**

* API may change
* iOS only (for now)
* not feature complete

---

## 🗺 Roadmap

* [ ] Android support
* [ ] FlashList integration
* [ ] LegendList integration
* [ ] virtualization engine
* [ ] streaming optimization layer
* [ ] message grouping system
* [ ] typing indicator primitives

---

## 🧭 Vision

embedai is becoming the **UI foundation layer for AI-native apps**.

Future direction:

* agent UI runtime
* conversation memory layer
* multimodal chat surfaces
* AI workflow UI primitives

---

## 🤝 Contributing

We welcome contributions, ideas, and experiments.

---

## 📜 License

MIT

---

## 💬 Final Thought

> If your app has **AI chat**, it deserves a **native experience**.

**embedai makes that possible.**
