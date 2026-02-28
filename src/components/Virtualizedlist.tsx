import { useEffect, type FC } from "react";
import { FixedSizeList, type ListChildComponentProps } from "react-window";

const Card = ({ item }: { item: string }) => {
    useEffect(() => {
        console.log('Card rendered:', item)
    }, [item])
    return (
        <div style={{ height: '50px', opacity: 0.5, border: '1px solid black', margin: '5px', backgroundColor: 'lightgray' }}>
            {item}
        </div>
    )
}

// Row component typed with ListChildComponentProps
const Row: FC<ListChildComponentProps> = ({ index, style }) => {
  return (
    <div style={{ ...style, padding: "10px" }}>
      <Card item={`Item ${index}`} />
    </div>
  );
};

const VirtualizedCardList: FC = () => {
  return (
    <FixedSizeList
      height={600}      // Visible container height
      width="100%"      // Full width
      itemSize={52}    // Height of each row
      itemCount={1000}  // Items 0 - 999

    >
      {Row}
    </FixedSizeList>
  );
};

export default VirtualizedCardList;