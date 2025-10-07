import { MagnifyingGlass, X } from '@phosphor-icons/react';
import { useContext } from 'react';

import { CategoryContext, SearchContext } from '../../pages/Bottles';

import palmTreeUrl from '../../assets/images/tall-palmtree.png';
import { useAppSelector } from '../../store/hook';
import Button from '../common/Button';

const SearchBar = () => {
  const setSearch = useContext(SearchContext);
  const { categories } = useAppSelector(state => state.config);
  const { category, setter } = useContext(CategoryContext);
  return (
    <section className="relative overflow-hidden h-hero p-10 bg-secondary-50 m-no-x-main flex justify-center items-center">
      <img src={palmTreeUrl} alt="palm tree" className="palm" />
      <img src={palmTreeUrl} alt="palm tree" className="search-palm" />
      <search className="search-size">
        <p className="text-primary text-title text-xl text-center m-b-4">
          Rechercher une bouteille
        </p>
        <form className="flex justify-between items-center bg-white size-full rounded-lg search-border px-4">
          <input
            type="text"
            placeholder="Trois rivières"
            className="search-input text-lg"
            onChange={e => setSearch(e.target.value)}
          />
          <MagnifyingGlass size={32} className="search-icon" />
        </form>
        <div className="flex justify-center m-t-4 gap-2">
          {!category ? (
            <>
              {categories.map(({ label }) => (
                <Button key={'add' + label} onClick={() => setter(label)}>
                  {label}
                </Button>
              ))}
            </>
          ) : (
            <>
              {categories
                .filter(({ label }) => label === category)
                .map(({ label }) => (
                  <Button key={'del' + label} onClick={() => setter(null)}>
                    {label} <X />
                  </Button>
                ))}
            </>
          )}
        </div>
      </search>
    </section>
  );
};
export default SearchBar;
