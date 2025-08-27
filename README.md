## Number of stars rating


![CI](https://github.com/NMYurchenko-max/ra-prop-rating/actions/workflows/web.yml/badge.svg)

[deploy](https://nmyurchenko-max.github.io/ra-props-rating/)

=========

### Описание - задача по теме "React. «Props и Typescript»

Простое представление рейтинга: ранг - число звезд.

Звёзды рейтинга представлены тегом `<ul>` с классом `card-body-stars`
Для отображения символа звезды внутри тега `<li>` используйте компонент `Star.tsx`
Вид компонента задан, он должен выдавать следующий вид:

```jsx
...
return (
  <ul class="card-body-stars u-clearfix">
      <li>
          <svg fill="#D3BCA2" height="28" viewBox="0 0 18 18" width="28" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 11.3l3.71 2.7-1.42-4.36L15 7h-4.55L9 2.5 7.55 7H3l3.71 2.64L5.29 14z"/>
              <path d="M0 0h18v18H0z" fill="none"/>
          </svg>
      </li>
  </ul>
)
```

```tsx
// Внутри App.txt
import Stars from './Stars';
...
return (
    <Stars count={1}/>
    ...
);
```
[Домашнее задание к занятию «Props и Typescript»](https://github.com/netology-code/ra16-homeworks/tree/ra-51/props/films)

### Инструменты:

- React
- TypeScript
- Vite

установка: ` yarn create vite my-app --template react-ts`

========

## Использование

Клонировать репозиторий:

```git clone https://github.com/NMYurchenko-max/ra-props-rating.git```

Установка зависимостей:

```cd ra-props-rating```

```yarn install```

Запустить проект:

```yarn build```

```yarn dev```


