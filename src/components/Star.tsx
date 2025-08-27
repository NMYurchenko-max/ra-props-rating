interface StarProps {
  /**
   * Определяет состояние заполнения звезды
   * - true: звезда заполнена цветом #f1ad5f
   * - false: звезда пустая  #ebc8c8
   * - type: boolean
   * @default true
   */
  isFilled?: boolean;
}

/**
 * Компонент Star - отображает одну звезду рейтинга
 * 
 * @component
 * @param props - Свойства компонента
 * @param [props.isFilled=true] - Флаг, указывающий заполнена ли звезда
 * @returns SVG элемент звезды
 * 
 * @example
 * // Отображение заполненной звезды
 * <Star isFilled={true} />
 * 
 * // Отображение пустой звезды
 * <Star isFilled={false} />
 */
export default function Star(props: StarProps) {
  return (
    <svg
      fill={props.isFilled ? '#f1ad5f' : 'none'}
      height="28"
      viewBox="0 0 18 18"
      width="28"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M9 11.3l3.71 2.7-1.42-4.36L15 7h-4.55L9 2.5 7.55 7H3l3.71 2.64L5.29 14z" />
      <path
        d="M0 0h18v18H0z"
        fill="none"
      />
    </svg>
  );
} 
