import React from 'react';
import { ReactComponent as SearchIcon } from 'assets/svg/search.svg';
import './style.scss';

const SearchBox = props => {
  const {
    onSubmit,
    onChangeText,
    placeholder,
    name,
    searchTypes,
    onChangeSearchType,
    value,
  } = props;
  return (
    <ul className="navbar-nav searchFilter">
      <li>
        <div>
          {searchTypes && searchTypes.length > 0 && (
            <div className="form-group searchTypeList">
              <select
                className="form-control"
                id="sel1"
                onChange={onChangeSearchType}
              >
                {searchTypes.map((item, index) => (
                  <option
                    key={`search_type_list__${index.toString()}`}
                    value={item.value}
                  >
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
          )}
          <form className="searchForm" onSubmit={onSubmit}>
            <div className="searchWrapper mainSearch">
              <input
                type="text"
                name={name}
                className="searchTextfield"
                placeholder={placeholder}
                value={value}
                onChange={e => onChangeText(e.target.value)}
              />

              <SearchIcon className="searchIcon" />
            </div>
          </form>
        </div>
      </li>
    </ul>
  );
};

export default SearchBox;
