import {
  createContext,
  Dispatch,
  SetStateAction,
  useEffect,
  useState,
} from 'react';

import BottleCard from '../../components/Bottles/BottleCard';
import SearchBar from '../../components/Bottles/SearchBar';
import useTitle from '../../hooks/useTitle';
import { BottleType } from '../../types/bottles';
export const SearchContext = createContext<Dispatch<SetStateAction<string>>>(
  () => {},
);
type CategoryContextType = {
  category: string | null;
  setter: Dispatch<SetStateAction<string | null>>;
};
export const CategoryContext = createContext<CategoryContextType>({
  category: null,
  setter: () => {},
});
const Bottles = () => {
  useTitle('Les Bouteilles');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const [bottles, setBottles] = useState<BottleType[]>();
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_HOST}/bottles`)
      .then(response => response.json())
      .then(data => setBottles(data.data))
      .catch(error => console.error(error));
  }, []);
  return (
    <>
      <SearchContext.Provider value={setSearch}>
        <CategoryContext.Provider value={{ category, setter: setCategory }}>
          <SearchBar />
          <section className="py-3">
            <ul className="px-4">
              {bottles &&
                bottles
                  .filter(({ name }) =>
                    name.toLowerCase().includes(search.toLowerCase()),
                  )
                  .filter(({ categories }) =>
                    categories.includes(category ? category : categories[0]),
                  )
                  .map(({ id, name, country, categories, imageUrl }) => (
                    <>
                      <li key={'bottle' + id} className="my-2 px-4">
                        <BottleCard
                          index={id}
                          name={name}
                          country={country}
                          category={categories.join(', ')}
                          imageUrl={imageUrl}
                        />
                      </li>
                      {id !== bottles.length && <hr />}
                    </>
                  ))}
            </ul>
          </section>
        </CategoryContext.Provider>
      </SearchContext.Provider>
    </>
  );
};

export default Bottles;
