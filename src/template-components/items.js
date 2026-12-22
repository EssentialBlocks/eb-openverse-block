import { __ } from "@wordpress/i18n";

export default function Items(props) {
  const { data, selectedItems = [], toggleItem } = props;

  return (
    <div className="eb-openverse-grid">
      {Array.isArray(data) &&
        data.map((item) => {
          const position = selectedItems.findIndex(
            (selected) => selected.id === item.id
          );
          const isSelected = position > -1;

          return (
            <div
              key={item.id}
              role="checkbox"
              aria-checked={isSelected}
              tabIndex={0}
              className={`eb-openverse-grid-item ${isSelected ? "selected" : ""}`}
              onClick={() => toggleItem(item)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleItem(item);
                }
              }}
            >
              <div className="eb_openverse_item_thumbnail">
                <img src={item.url} alt={item.title || ""} />
              </div>
              {isSelected && (
                <span
                  className="eb-openverse-select-badge"
                  aria-label={__("Selected", "eb-openverse-block")}
                >
                  {position + 1}
                </span>
              )}
            </div>
          );
        })}
    </div>
  );
}
