const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'pending', label: 'Pending' },
  { id: 'completed', label: 'Completed' },
];

export default function FilterTabs({ activeFilter, onChangeFilter, counts }) {
  return (
    <div className="filter-bar">
      <div className="filter-tabs" role="tablist" aria-label="Filter study tasks">
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`filter-tab ${isActive ? 'is-active' : ''}`}
              onClick={() => onChangeFilter(filter.id)}
            >
              <span>{filter.label}</span>
              <span className="filter-count">{counts[filter.id]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
