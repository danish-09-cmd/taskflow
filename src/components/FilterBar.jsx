import Icon from './Icon.jsx';

export default function FilterBar({ search, setSearch, priority, setPriority, tag, setTag, tags, hasFilters, onClear }) {
  return (
    <div className="filter-bar" aria-label="Filter tasks">
      <label className="search-field">
        <Icon name="search" size={17} />
        <span className="sr-only">Search by task title</span>
        <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search tasks..." />
        <kbd>/</kbd>
      </label>
      <label className="select-field">
        <span className="sr-only">Filter by priority</span>
        <select value={priority} onChange={(event) => setPriority(event.target.value)}>
          <option value="all">All priorities</option>
          <option value="High">High priority</option>
          <option value="Medium">Medium priority</option>
          <option value="Low">Low priority</option>
        </select>
      </label>
      <label className="select-field">
        <span className="sr-only">Filter by tag</span>
        <select value={tag} onChange={(event) => setTag(event.target.value)}>
          <option value="all">All tags</option>
          {tags.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </label>
      {hasFilters && <button className="clear-filters" type="button" onClick={onClear}>Clear filters</button>}
    </div>
  );
}
