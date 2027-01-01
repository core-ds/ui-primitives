# Глиф-26: конвертация нейминга

## Входные данные

Базовое имя берётся из имени `Component set`. Значения `Style`, `Size` и `Color` берутся из экспортируемого `Component`. Из них собирается [полное имя иконки](source-requirements.md#полное-имя-иконки) с учётом [технических модификаторов](source-requirements.md#технические-модификаторы).

## Форматы имён

В примерах базовое имя — `metal-gold-rounded`, свойства варианта — `Style=Line`, `Size=24`, `Color=True`.

| Куда                   | Правило                                                                                                             | Пример                                                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| SVG                    | Полное имя иконки.                                                                                                  | `glyph-26_metal-gold-rounded-line_24_color.svg`                                                              |
| `middle`               | Полное имя иконки без `.svg`.                                                                                       | `glyph-26_metal-gold-rounded-line_24_color`                                                                  |
| `Description` варианта | `middle` в квадратных скобках.                                                                                      | `[glyph-26_metal-gold-rounded-line_24_color]`                                                                |
| `cdn`                  | То же значение, что и `middle`.                                                                                     | `glyph-26_metal-gold-rounded-line_24_color`                                                                  |
| `url`                  | Адрес `https://alfabank.servicecdn.ru/icons/` и полное имя иконки.                                                  | `https://alfabank.servicecdn.ru/icons/glyph-26_metal-gold-rounded-line_24_color.svg`                         |
| `android`              | Заменить все дефисы в `middle` на подчёркивания.                                                                    | `glyph_26_metal_gold_rounded_line_24_color`                                                                  |
| `ios`                  | Убрать дефисы из `middle` и перевести следующую за каждым дефисом букву в верхний регистр. Подчёркивания сохранить. | `glyph26_metalGoldRoundedLine_24_color`                                                                      |
| `web` и ключ JSON      | Объединить базовое имя, технические модификаторы из полного имени и окончание `Icon` в `PascalCase`.                | `MetalGoldRoundedLine24ColorIcon`                                                                            |
| `webComponent`         | Строка импорта компонента по его имени `web` из `@alfalab/icons-glyph-26`.                                          | `import { MetalGoldRoundedLine24ColorIcon } from '@alfalab/icons-glyph-26/MetalGoldRoundedLine24ColorIcon';` |

## Примеры JSON с цветом и без

```json
{
    "MetalGoldLine24ColorIcon": {
        "description": "металл, золото, слиток",
        "web": "MetalGoldLine24ColorIcon",
        "webComponent": "import { MetalGoldLine24ColorIcon } from '@alfalab/icons-glyph-26/MetalGoldLine24ColorIcon';",
        "android": "glyph_26_metal_gold_line_24_color",
        "ios": "glyph26_metalGoldLine_24_color",
        "middle": "glyph-26_metal-gold-line_24_color",
        "cdn": "glyph-26_metal-gold-line_24_color",
        "url": "https://alfabank.servicecdn.ru/icons/glyph-26_metal-gold-line_24_color.svg"
    },
    "MetalGoldLine24Icon": {
        "description": "металл, золото, слиток",
        "web": "MetalGoldLine24Icon",
        "webComponent": "import { MetalGoldLine24Icon } from '@alfalab/icons-glyph-26/MetalGoldLine24Icon';",
        "android": "glyph_26_metal_gold_line_24",
        "ios": "glyph26_metalGoldLine_24",
        "middle": "glyph-26_metal-gold-line_24",
        "cdn": "glyph-26_metal-gold-line_24",
        "url": "https://alfabank.servicecdn.ru/icons/glyph-26_metal-gold-line_24.svg"
    }
}
```
