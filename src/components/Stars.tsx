import Star from "./Star.tsx";

interface StarsProps {
  /**
   * Количество звезд
   */
  count: number;
}

/**
 * Отдает список звезд на основе предоставленного подсчета.
 * Если количество не является целым числом или находится 
 * за пределами диапазона от 1 до 5, отдает пустой фрагмент.
 *
 * @param - репутация для компонента звезд starsprops.
 * @param [props.count = 0] - количество звезд для рендеринга, тип number. 
 * Должно быть целое число между 1 и 5.
 * @returns - Список звезд или пустой фрагмент, jsx.element.
 */
function Stars({ count = 0 }: StarsProps) {
  if (!Number.isInteger(count) || count < 1 || count > 5) {
    return (<></>);
  }

  return (
    <ul className="card-body-stars u-clearfix">  
      {Array.from({ length: count }, ((_, i) => i + 1)).map((i) => (
        <li key={i}>
          <Star isFilled={i <= count} />
        </li>
      ))}
    </ul>
  );
}

export default Stars;
